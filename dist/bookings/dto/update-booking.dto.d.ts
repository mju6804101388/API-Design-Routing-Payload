import type { Booking } from '../bookings.data.js';
export declare class UpdateBookingDto {
    room?: Booking['room'];
    bookedBy?: string;
    date?: string;
    startHour?: number;
    hours?: number;
}
