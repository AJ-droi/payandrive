import {
  Body,
  Controller,
  ForbiddenException,
  Get,
  Headers,
  Logger,
  Post,
  Query,
} from '@nestjs/common';
import { WhatsAppBookingLinkDto } from './dto/booking-link.dto';
import { WhatsAppService } from './whatsapp.service';

@Controller()
export class WhatsAppController {
  private readonly logger = new Logger(WhatsAppController.name);

  constructor(private readonly whatsappService: WhatsAppService) {}

  @Get('webhooks/whatsapp')
  verify(
    @Query('hub.mode') mode?: string,
    @Query('hub.verify_token') verifyToken?: string,
    @Query('hub.challenge') challenge?: string,
  ) {
    this.logger.log(
      `Webhook verification request received: mode=${mode ?? 'missing'}, challengePresent=${Boolean(challenge)}`,
    );
    const result = this.whatsappService.verifyWebhook(mode, verifyToken, challenge);

    if (result.ok) {
      return result.challenge;
    }

    throw new ForbiddenException(result.message);
  }

  @Post('webhooks/whatsapp')
  async webhook(
    @Body() payload: Record<string, unknown>,
    @Headers('x-hub-signature-256') signature?: string,
  ) {
    this.logger.log(
      `Inbound WhatsApp webhook hit: entryCount=${
        Array.isArray(payload.entry) ? payload.entry.length : 0
      }, directFrom=${typeof payload.from === 'string' ? payload.from : 'n/a'}, signaturePresent=${Boolean(signature)}`,
    );
    return this.whatsappService.handleWebhook(payload, signature);
  }

  @Post('whatsapp/send')
  send(@Body() payload: { to: string; message: string }) {
    return this.whatsappService.sendMessage(payload);
  }

  @Post('whatsapp/booking-link')
  bookingLink(@Body() payload: WhatsAppBookingLinkDto) {
    return this.whatsappService.generateBookingLink(payload);
  }
}
