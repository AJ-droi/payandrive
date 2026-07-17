import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import configuration from './common/config';
import { validateEnvironment } from './common/config/env.validation';
import { createTypeOrmOptions } from './common/db/typeorm.config';
import { HealthModule } from './health/health.module';
import { BookingModule } from './modules/bookings/booking.module';
import { CustomerModule } from './modules/customers/customer.module';
import { NotificationModule } from './modules/notifications/notification.module';
import { PaymentModule } from './modules/payments/payment.module';
import { VehicleModule } from './modules/vehicles/vehicle.module';
import { WhatsAppModule } from './modules/whatsapp/whatsapp.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
      validate: validateEnvironment,
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: createTypeOrmOptions,
    }),
    HealthModule,
    VehicleModule,
    BookingModule,
    CustomerModule,
    PaymentModule,
    WhatsAppModule,
    NotificationModule,
  ],
})
export class AppModule {}
