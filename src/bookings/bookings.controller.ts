import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import type { Booking } from './bookings.data.js';
import { BookingsService } from './bookings.service.js';
import type { CreateBookingDto } from './dto/create-booking.dto.js';
import type { UpdateBookingDto } from './dto/update-booking.dto.js';
const ROOMS: Booking['room'][] = ['R301', 'R302', 'R401', 'R402'];
@Controller({ path: 'bookings', version: '1' })
export class BookingsController {
  constructor(private readonly service: BookingsService) {}
  @Get()
  findAll(
    @Query('room') room?: string,
    @Query('date') date?: string,
    @Query('page') pageText = '1',
    @Query('limit') limitText = '10',
  ) {
    if (room !== undefined && !ROOMS.includes(room as Booking['room']))
      throw new BadRequestException('room ต้องเป็น R301, R302, R401 หรือ R402');
    if (date !== undefined && !this.isValidDate(date))
      throw new BadRequestException('date ต้องเป็นวันที่จริงรูปแบบ YYYY-MM-DD');
    const page = Number(pageText);
    const limit = Number(limitText);
    if (!Number.isInteger(page) || page < 1)
      throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
    if (!Number.isInteger(limit) || limit < 1 || limit > 50)
      throw new BadRequestException('limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50');
    return this.service.findAll(room, date, page, limit);
  }
  @Get('search')
  search(@Query('q') q?: string) {
    if (!q?.trim())
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    return { data: this.service.search(q) };
  }
  @Get(':id') findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }
  @Post() create(@Body() body: CreateBookingDto) {
    this.validate(body as unknown as Record<string, unknown>, false);
    return this.service.create(body);
  }
  @Patch(':id') update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateBookingDto,
  ) {
    this.validate(body as Record<string, unknown>, true);
    return this.service.update(id, body);
  }
  @Delete(':id') @HttpCode(204) remove(
    @Param('id', ParseIntPipe) id: number,
  ): void {
    this.service.remove(id);
  }
  private isValidDate(value: string): boolean {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const parsed = new Date(`${value}T00:00:00.000Z`);
    return (
      !Number.isNaN(parsed.valueOf()) &&
      parsed.toISOString().slice(0, 10) === value
    );
  }
  private validate(body: Record<string, unknown>, partial: boolean) {
    const fields = ['room', 'bookedBy', 'date', 'startHour', 'hours'];
    if (!body || typeof body !== 'object' || Array.isArray(body))
      throw new BadRequestException('Body ต้องเป็น JSON object');
    if (partial && Object.keys(body).length === 0)
      throw new BadRequestException('ต้องส่งข้อมูลที่ต้องการแก้ไข');
    for (const key of Object.keys(body))
      if (!fields.includes(key))
        throw new BadRequestException(`ไม่รองรับเขตข้อมูล ${key}`);
    if (!partial)
      for (const key of fields)
        if (!(key in body)) throw new BadRequestException(`ต้องระบุ ${key}`);
    if (
      'room' in body &&
      (typeof body.room !== 'string' ||
        !ROOMS.includes(body.room as Booking['room']))
    )
      throw new BadRequestException('room ต้องเป็น R301, R302, R401 หรือ R402');
    if (
      'bookedBy' in body &&
      (typeof body.bookedBy !== 'string' ||
        body.bookedBy.trim().length < 1 ||
        body.bookedBy.length > 80)
    )
      throw new BadRequestException('bookedBy ต้องยาว 1 ถึง 80 อักขระ');
    if (
      'date' in body &&
      (typeof body.date !== 'string' || !this.isValidDate(body.date))
    )
      throw new BadRequestException('date ต้องเป็นวันที่จริงรูปแบบ YYYY-MM-DD');
    if (
      'startHour' in body &&
      (!Number.isInteger(body.startHour) ||
        (body.startHour as number) < 8 ||
        (body.startHour as number) > 18)
    )
      throw new BadRequestException('startHour ต้องเป็นจำนวนเต็มระหว่าง 8 ถึง 18');
    if (
      'hours' in body &&
      (!Number.isInteger(body.hours) ||
        (body.hours as number) < 1 ||
        (body.hours as number) > 4)
    )
      throw new BadRequestException('hours ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 4');
  }
}
