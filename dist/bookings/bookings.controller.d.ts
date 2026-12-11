import type { Booking } from './bookings.data.js';
import { BookingsService } from './bookings.service.js';
import type { CreateBookingDto } from './dto/create-booking.dto.js';
import type { UpdateBookingDto } from './dto/update-booking.dto.js';
export declare class BookingsController {
    private readonly service;
    constructor(service: BookingsService);
    findAll(room?: string, date?: string, pageText?: string, limitText?: string): {
        data: Booking[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    search(q?: string): {
        data: Booking[];
    };
    findOne(id: number): Booking;
    create(body: CreateBookingDto): Booking;
    update(id: number, body: UpdateBookingDto): Booking;
    remove(id: number): void;
    private isValidDate;
    private validate;
}
