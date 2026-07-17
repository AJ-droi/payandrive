import { OutboxEvent } from '../events/outbox-event.entity';
import { BookingLock } from '../../modules/bookings/entities/booking-lock.entity';
import { Booking } from '../../modules/bookings/entities/booking.entity';
import { Customer } from '../../modules/customers/entities/customer.entity';
import { Payment } from '../../modules/payments/entities/payment.entity';
import { VehicleAvailability } from '../../modules/vehicles/entities/vehicle-availability.entity';
import { VehicleImage } from '../../modules/vehicles/entities/vehicle-image.entity';
import { Vehicle } from '../../modules/vehicles/entities/vehicle.entity';
import { ConversationSession } from '../../modules/whatsapp/entities/conversation-session.entity';

export const databaseEntities = [
  Vehicle,
  VehicleImage,
  VehicleAvailability,
  Booking,
  BookingLock,
  Customer,
  Payment,
  ConversationSession,
  OutboxEvent,
];
