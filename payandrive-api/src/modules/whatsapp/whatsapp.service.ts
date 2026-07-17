import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { VehicleService } from '../vehicles/vehicle.service';
import { Vehicle } from '../vehicles/entities/vehicle.entity';
import { WhatsAppBookingLinkDto } from './dto/booking-link.dto';
import { ConversationSession } from './entities/conversation-session.entity';

type WhatsAppFlowStep =
  | 'START'
  | 'ASK_PURPOSE'
  | 'BROWSE_AVAILABLE'
  | 'ASK_BUDGET'
  | 'ASK_CITY'
  | 'ASK_PICKUP_DATE'
  | 'ASK_DAYS'
  | 'AWAIT_SELECTION'
  | 'COMPLETED';

type ConversationData = {
  purpose?: string;
  budgetMax?: number;
  city?: string;
  pickupDate?: string;
  days?: number;
  suggestedVehicleIds?: string[];
  selectedVehicleId?: string;
};

type WebhookPayload = {
  from?: string;
  text?: string;
  message?: string;
  body?: string;
};

type NormalizedIncomingMessage = {
  from: string;
  text: string;
  messageId?: string;
  type?: string;
  source: 'meta' | 'local';
};

@Injectable()
export class WhatsAppService {
  private readonly logger = new Logger(WhatsAppService.name);

  constructor(
    @InjectRepository(ConversationSession)
    private readonly sessionRepo: Repository<ConversationSession>,
    private readonly vehicleService: VehicleService,
    private readonly configService: ConfigService,
  ) {}

  verifyWebhook(mode?: string, verifyToken?: string, challenge?: string) {
    const expectedToken = this.configService.get<string>('WHATSAPP_VERIFY_TOKEN')?.trim();
    const normalizedMode = mode?.trim();
    const normalizedVerifyToken = verifyToken?.trim();
    const normalizedChallenge = challenge?.trim();
    const isValid =
      normalizedMode === 'subscribe' &&
      !!normalizedVerifyToken &&
      normalizedVerifyToken === expectedToken &&
      !!normalizedChallenge;

    if (!isValid) {
      this.logger.warn(
        `WhatsApp webhook verification failed: mode=${normalizedMode ?? 'missing'}, tokenMatch=${
          normalizedVerifyToken === expectedToken
        }, challengePresent=${Boolean(normalizedChallenge)}`,
      );
      return {
        ok: false,
        message: 'Invalid webhook verification request',
      };
    }

    return {
      ok: true,
      challenge: normalizedChallenge,
    };
  }

  async handleWebhook(payload: Record<string, unknown>, _signature?: string) {
    this.logger.log('Processing inbound WhatsApp webhook payload');
    const normalizedMessage = this.normalizeIncomingPayload(payload);

    if (!normalizedMessage) {
      this.logger.warn('Webhook received but no supported inbound message was found');
      return { ok: true, ignored: true };
    }

    this.logger.log(
      `Normalized inbound WhatsApp message: from=${normalizedMessage.from}, type=${
        normalizedMessage.type ?? 'text'
      }, source=${normalizedMessage.source}, text="${normalizedMessage.text}"`,
    );

    const phoneNumber = normalizedMessage.from;
    const incomingMessage = normalizedMessage.text;

    const existingSession = await this.sessionRepo.findOneBy({ phoneNumber });
    const currentStep = (existingSession?.currentStep as WhatsAppFlowStep | undefined) ?? 'START';
    const sessionData = (existingSession?.data as ConversationData | undefined) ?? {};

    const lowerMessage = incomingMessage.toLowerCase();
    if (!incomingMessage || ['hi', 'hello', 'hey', 'start', 'menu', 'reset'].includes(lowerMessage)) {
      const response = await this.saveAndReply(phoneNumber, 'ASK_PURPOSE', {}, this.getPurposePrompt());
      await this.dispatchOutboundReply(response);
      return response;
    }

    let response:
      | Awaited<ReturnType<WhatsAppService['saveAndReply']>>
      | undefined;

    switch (currentStep) {
      case 'START':
      case 'ASK_PURPOSE': {
        if (this.isBrowseRequest(incomingMessage)) {
          const matches = await this.vehicleService.findMatches({ limit: 5 });
          const browseMessage =
            matches.length > 0
              ? this.buildVehicleOptionsMessage(
                  matches,
                  'Here are some currently available vehicles you can choose from:',
                )
              : 'There are no vehicles available right now. Please reply with START to try again later.';

          response = await this.saveAndReply(
            phoneNumber,
            matches.length > 0 ? 'AWAIT_SELECTION' : 'ASK_PURPOSE',
            {
              ...sessionData,
              suggestedVehicleIds: matches.map((vehicle) => vehicle.id),
            },
            browseMessage,
          );
          break;
        }

        const purpose = this.parsePurpose(incomingMessage);
        if (!purpose) {
          response = await this.saveAndReply(phoneNumber, 'ASK_PURPOSE', sessionData, this.getPurposePrompt());
          break;
        }

        response = await this.saveAndReply(
          phoneNumber,
          'ASK_BUDGET',
          { ...sessionData, purpose },
          `Great. What is your daily budget in naira?\nExample: 200000`,
        );
        break;
      }

      case 'ASK_BUDGET': {
        const budgetMax = this.parseBudget(incomingMessage);
        if (!budgetMax) {
          response = await this.saveAndReply(
            phoneNumber,
            'ASK_BUDGET',
            sessionData,
            'Please send your preferred daily budget as a number in naira.\nExample: 180000',
          );
          break;
        }

        response = await this.saveAndReply(
          phoneNumber,
          'ASK_CITY',
          { ...sessionData, budgetMax },
          'Which city do you need the vehicle in?\nExample: Abuja or Lagos',
        );
        break;
      }

      case 'ASK_CITY': {
        const city = incomingMessage;
        response = await this.saveAndReply(
          phoneNumber,
          'ASK_PICKUP_DATE',
          { ...sessionData, city },
          'What is your pickup date?\nUse YYYY-MM-DD format.',
        );
        break;
      }

      case 'ASK_PICKUP_DATE': {
        if (!this.isValidDateInput(incomingMessage)) {
          response = await this.saveAndReply(
            phoneNumber,
            'ASK_PICKUP_DATE',
            sessionData,
            'Please send the pickup date in YYYY-MM-DD format.\nExample: 2026-07-20',
          );
          break;
        }

        response = await this.saveAndReply(
          phoneNumber,
          'ASK_DAYS',
          { ...sessionData, pickupDate: incomingMessage },
          'How many rental days do you need?\nExample: 3',
        );
        break;
      }

      case 'ASK_DAYS': {
        const days = this.parsePositiveInt(incomingMessage);
        if (!days) {
          response = await this.saveAndReply(
            phoneNumber,
            'ASK_DAYS',
            sessionData,
            'Please send the number of rental days as a whole number.\nExample: 3',
          );
          break;
        }

        const updatedData = { ...sessionData, days };
        const matches = await this.vehicleService.findMatches({
          city: updatedData.city,
          budgetMax: updatedData.budgetMax,
          categories: this.mapPurposeToCategories(updatedData.purpose),
          limit: 3,
        });

        if (matches.length === 0) {
          response = await this.saveAndReply(
            phoneNumber,
            'ASK_PURPOSE',
            {},
            'I could not find a vehicle for those preferences right now. Let us try again.\n\n' +
              this.getPurposePrompt(),
          );
          break;
        }

        const message = this.buildVehicleOptionsMessage(matches);
        response = await this.saveAndReply(
          phoneNumber,
          'AWAIT_SELECTION',
          {
            ...updatedData,
            suggestedVehicleIds: matches.map((vehicle) => vehicle.id),
          },
          message,
        );
        break;
      }

      case 'AWAIT_SELECTION': {
        const selectedIndex = this.parsePositiveInt(incomingMessage);
        const suggestedVehicleIds = sessionData.suggestedVehicleIds ?? [];

        if (!selectedIndex || selectedIndex > suggestedVehicleIds.length) {
          response = await this.saveAndReply(
            phoneNumber,
            'AWAIT_SELECTION',
            sessionData,
            'Reply with the number of the vehicle you want to continue with.\nExample: 1',
          );
          break;
        }

        const selectedVehicleId = suggestedVehicleIds[selectedIndex - 1];
        const selectedVehicle = await this.vehicleService.getById(selectedVehicleId);
        if (!selectedVehicle) {
          response = await this.saveAndReply(
            phoneNumber,
            'ASK_PURPOSE',
            {},
            'That option is no longer available. Let us start again.\n\n' + this.getPurposePrompt(),
          );
          break;
        }

        const vehicleUrl = this.buildVehicleInformationUrl(selectedVehicle, sessionData);
        const paymentUrl = this.buildVehicleBookingUrl(selectedVehicle, sessionData);

        response = await this.saveAndReply(
          phoneNumber,
          'COMPLETED',
          { ...sessionData, selectedVehicleId },
          [
            `Excellent choice. I recommend the ${selectedVehicle.name}.`,
            `Vehicle information: ${vehicleUrl}`,
            `Continue to booking and payment: ${paymentUrl}`,
            'If you want another option, reply with START and I will help you again.',
          ].join('\n\n'),
        );
        break;
      }

      case 'COMPLETED':
      default:
        response = await this.saveAndReply(
          phoneNumber,
          'ASK_PURPOSE',
          {},
          'Ready to book another vehicle?\n\n' + this.getPurposePrompt(),
        );
        break;
    }

    if (response) {
      this.logger.log(
        `Conversation step ${response.step} generated reply for ${response.phoneNumber}`,
      );
      await this.dispatchOutboundReply(response);
      return response;
    }

    return { ok: true, ignored: true };
  }

  generateBookingLink(dto: WhatsAppBookingLinkDto) {
    const query = new URLSearchParams({
      pickupLocation: dto.city,
      pickupDate: dto.pickupDate,
      returnDate: this.addDays(dto.pickupDate, dto.days),
      pickupTime: '10:00',
      returnTime: '10:00',
    });
    const url = `${this.getFrontendBaseUrl()}/vehicles?${query.toString()}`;
    return { url };
  }

  async sendMessage(payload: { to: string; message: string }) {
    this.logger.log(`Attempting outbound WhatsApp send to ${payload.to}`);
    const accessToken = this.configService.get<string>('WHATSAPP_ACCESS_TOKEN');
    const phoneNumberId = this.configService.get<string>('WHATSAPP_PHONE_NUMBER_ID');
    const apiVersion = this.configService.get<string>('WHATSAPP_API_VERSION') || 'v23.0';

    if (!accessToken || !phoneNumberId) {
      this.logger.warn(
        'WhatsApp outbound message skipped because WHATSAPP_ACCESS_TOKEN or WHATSAPP_PHONE_NUMBER_ID is missing.',
      );
      return { queued: false, reason: 'missing_whatsapp_configuration', ...payload };
    }

    const endpoint = `https://graph.facebook.com/${apiVersion}/${phoneNumberId}/messages`;
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        recipient_type: 'individual',
        to: payload.to,
        type: 'text',
        text: {
          preview_url: true,
          body: payload.message,
        },
      }),
    });

    const responseBody = await response.json().catch(() => ({}));
    if (!response.ok) {
      this.logger.error(
        `WhatsApp send failed with status ${response.status}: ${JSON.stringify(responseBody)}`,
      );
      return {
        queued: false,
        statusCode: response.status,
        error: responseBody,
        ...payload,
      };
    }

    this.logger.log(`WhatsApp send succeeded for ${payload.to}`);
    return {
      queued: true,
      providerResponse: responseBody,
      ...payload,
    };
  }

  private async saveAndReply(
    phoneNumber: string,
    currentStep: WhatsAppFlowStep,
    data: ConversationData,
    reply: string,
  ) {
    await this.sessionRepo.upsert(
      {
        phoneNumber,
        currentStep,
        data,
      },
      ['phoneNumber'],
    );

    return {
      ok: true,
      phoneNumber,
      currentStep,
      step: currentStep,
      reply,
      nextAction: currentStep,
    };
  }

  private normalizeIncomingPayload(payload: Record<string, unknown>): NormalizedIncomingMessage | null {
    const directPayload = payload as WebhookPayload;
    if (directPayload.from && (directPayload.text || directPayload.message || directPayload.body)) {
      return {
        from: String(directPayload.from).trim(),
        text: String(directPayload.text || directPayload.message || directPayload.body || '').trim(),
        source: 'local',
      };
    }

    const entry = Array.isArray(payload.entry) ? payload.entry[0] : undefined;
    const change = entry && Array.isArray((entry as { changes?: unknown[] }).changes)
      ? ((entry as { changes?: unknown[] }).changes?.[0] as
          | { value?: Record<string, unknown> }
          | undefined)
      : undefined;
    const value = change?.value;

    const statuses = Array.isArray(value?.statuses) ? value.statuses : [];
    if (statuses.length > 0) {
      this.logger.debug(`Ignoring WhatsApp status webhook: ${JSON.stringify(statuses[0])}`);
      return null;
    }

    const contacts = Array.isArray(value?.contacts) ? value.contacts : [];
    const messages = Array.isArray(value?.messages) ? value.messages : [];
    const message = messages[0] as
      | {
          from?: string;
          id?: string;
          type?: string;
          text?: { body?: string };
          button?: { text?: string };
          interactive?: {
            button_reply?: { title?: string };
            list_reply?: { title?: string };
          };
        }
      | undefined;

    if (!message?.from) {
      return null;
    }

    const text =
      message.text?.body ||
      message.button?.text ||
      message.interactive?.button_reply?.title ||
      message.interactive?.list_reply?.title ||
      '';

    if (!text.trim()) {
      this.logger.debug(
        `Ignoring non-text WhatsApp message for ${message.from}: ${JSON.stringify({
          type: message.type,
          contact: contacts[0],
        })}`,
      );
      return null;
    }

    return {
      from: String(message.from).trim(),
      text: text.trim(),
      messageId: message.id,
      type: message.type,
      source: 'meta',
    };
  }

  private async dispatchOutboundReply(response: {
    phoneNumber: string;
    reply: string;
  }) {
    await this.sendMessage({
      to: response.phoneNumber,
      message: response.reply,
    });
  }

  private getPurposePrompt() {
    return [
      'Welcome to PayanDrive. What do you need the vehicle for?',
      'Reply with one option:',
      '1. Business',
      '2. Airport transfer',
      '3. Family trip',
      '4. Weekend leisure',
      '5. Special event',
      '6. See available vehicles',
    ].join('\n');
  }

  private parsePurpose(message: string) {
    const normalized = message.trim().toLowerCase();
    const purposeMap: Record<string, string> = {
      '1': 'business',
      business: 'business',
      executive: 'business',
      corporate: 'business',
      '2': 'airport transfer',
      airport: 'airport transfer',
      transfer: 'airport transfer',
      '3': 'family trip',
      family: 'family trip',
      trip: 'family trip',
      '4': 'weekend leisure',
      weekend: 'weekend leisure',
      leisure: 'weekend leisure',
      '5': 'special event',
      wedding: 'special event',
      event: 'special event',
      occasion: 'special event',
    };

    return purposeMap[normalized];
  }

  private isBrowseRequest(message: string) {
    const normalized = message.trim().toLowerCase();
    return (
      normalized === '6' ||
      normalized === 'see available vehicles' ||
      normalized === 'available vehicles' ||
      normalized === 'browse vehicles' ||
      normalized === 'see vehicles' ||
      normalized === 'browse'
    );
  }

  private mapPurposeToCategories(purpose?: string) {
    switch (purpose) {
      case 'business':
        return ['executive', 'business', 'luxury', 'sedan'];
      case 'airport transfer':
        return ['airport', 'executive', 'sedan'];
      case 'family trip':
        return ['family', 'suv', 'minivan'];
      case 'weekend leisure':
        return ['suv', 'adventure', 'luxury'];
      case 'special event':
        return ['luxury', 'performance', 'coupe'];
      default:
        return [];
    }
  }

  private parseBudget(message: string) {
    const cleaned = message.replace(/[^\d]/g, '');
    if (!cleaned) {
      return null;
    }

    const value = Number(cleaned);
    return Number.isFinite(value) && value > 0 ? value : null;
  }

  private parsePositiveInt(message: string) {
    const value = Number.parseInt(message.trim(), 10);
    return Number.isInteger(value) && value > 0 ? value : null;
  }

  private isValidDateInput(value: string) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      return false;
    }

    const date = new Date(`${value}T00:00:00Z`);
    return !Number.isNaN(date.getTime());
  }

  private buildVehicleOptionsMessage(
    matches: Vehicle[],
    intro = 'Here are the best available vehicles for your request:',
  ) {
    const vehicleLines = matches.map((vehicle, index) => {
      const formattedRate = this.formatNaira(Number(vehicle.dailyRate));
      return `${index + 1}. ${vehicle.name} - ${formattedRate}/day - ${vehicle.category}`;
    });

    return [
      intro,
      ...vehicleLines,
      '',
      'Reply with the number of the vehicle you want to continue with.',
    ].join('\n');
  }

  private buildVehicleInformationUrl(vehicle: Vehicle, data: ConversationData) {
    const query = this.buildVehicleQuery(vehicle, data);
    return `${this.getFrontendBaseUrl()}/vehicles/${this.slugify(vehicle.name)}?${query.toString()}`;
  }

  private buildVehicleBookingUrl(vehicle: Vehicle, data: ConversationData) {
    const query = this.buildVehicleQuery(vehicle, data);
    return `${this.getFrontendBaseUrl()}/vehicles/${this.slugify(vehicle.name)}/booking?${query.toString()}`;
  }

  private buildVehicleQuery(vehicle: Vehicle, data: ConversationData) {
    const pickupDate = data.pickupDate ?? new Date().toISOString().slice(0, 10);
    const days = data.days ?? 1;

    return new URLSearchParams({
      vehicleName: vehicle.name,
      vehiclePrice: String(vehicle.dailyRate),
      vehicleCategory: vehicle.category,
      pickupLocation: data.city ?? 'Abuja',
      pickupDate,
      pickupTime: '10:00',
      returnDate: this.addDays(pickupDate, days),
      returnTime: '10:00',
    });
  }

  private addDays(startDate: string, days: number) {
    const date = new Date(`${startDate}T00:00:00Z`);
    date.setUTCDate(date.getUTCDate() + Math.max(1, days));
    return date.toISOString().slice(0, 10);
  }

  private slugify(value: string) {
    return value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }

  private formatNaira(amount: number) {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0,
    }).format(amount);
  }

  private getFrontendBaseUrl() {
    return this.configService.get<string>('FRONTEND_BASE_URL') || 'http://localhost:3000';
  }
}
