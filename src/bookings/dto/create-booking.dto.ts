import type { Booking } from '../bookings.data.js';
export class CreateBookingDto {
  room!: Booking['room'];
  bookedBy!: string;
  date!: string;
  startHour!: number;
  hours!: number;
}
