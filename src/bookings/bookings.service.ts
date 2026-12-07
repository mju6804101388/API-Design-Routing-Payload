import { Injectable, NotFoundException } from '@nestjs/common';
import type { Booking } from './bookings.data.js';
import { bookings } from './bookings.data.js';
@Injectable()
export class BookingsService {
  private readonly items: Booking[] = bookings.map((item) => ({ ...item }));
  private nextId = 11;
  findAll(
    room: string | undefined,
    date: string | undefined,
    page: number,
    limit: number,
  ) {
    const filtered = this.items.filter(
      (item) => (!room || item.room === room) && (!date || item.date === date),
    );
    const start = (page - 1) * limit;
    return {
      data: filtered.slice(start, start + limit),
      meta: {
        page,
        limit,
        total: filtered.length,
        totalPages: Math.ceil(filtered.length / limit),
      },
    };
  }
  search(q: string): Booking[] {
    const needle = q.trim().toLocaleLowerCase();
    return this.items.filter((item) =>
      item.bookedBy.toLocaleLowerCase().includes(needle),
    );
  }
  findOne(id: number): Booking {
    const item = this.items.find((value) => value.id === id);
    if (!item) throw new NotFoundException(`ไม่พบรายการจองรหัส ${id}`);
    return item;
  }
  create(input: Omit<Booking, 'id'>): Booking {
    const item = { id: this.nextId++, ...input };
    this.items.push(item);
    return item;
  }
  update(id: number, changes: Partial<Omit<Booking, 'id'>>): Booking {
    const item = this.findOne(id);
    Object.assign(item, changes);
    return item;
  }
  remove(id: number): void {
    const item = this.findOne(id);
    this.items.splice(this.items.indexOf(item), 1);
  }
}
