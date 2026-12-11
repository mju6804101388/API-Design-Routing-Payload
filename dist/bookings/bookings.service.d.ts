import type { Booking } from './bookings.data.js';
export declare class BookingsService {
    private readonly items;
    private nextId;
    findAll(room: string | undefined, date: string | undefined, page: number, limit: number): {
        data: Booking[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    search(q: string): Booking[];
    findOne(id: number): Booking;
    create(input: Omit<Booking, 'id'>): Booking;
    update(id: number, changes: Partial<Omit<Booking, 'id'>>): Booking;
    remove(id: number): void;
}
