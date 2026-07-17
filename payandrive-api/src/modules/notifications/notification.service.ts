import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class NotificationService {
  private readonly logger = new Logger(NotificationService.name);

  // This will later become an SQS/RabbitMQ consumer.
  handleEvent(eventType: string, payload: Record<string, unknown>) {
    this.logger.log(`Dispatching ${eventType} with payload ${JSON.stringify(payload)}`);
    return { dispatched: true, eventType };
  }
}
