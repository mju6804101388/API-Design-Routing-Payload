import type { Booking } from '../bookings.data.js';
export class UpdateBookingDto {
  room?: Booking['room'];
  bookedBy?: string;
  date?: string;
  startHour?: number;
  hours?: number;
}
