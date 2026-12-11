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
import { BooksService } from './books.service.js';
import type { CreateBookDto } from './dto/create-book.dto.js';
import type { UpdateBookDto } from './dto/update-book.dto.js';

const MAX_LIMIT = 50;
const BOOK_FIELDS = ['title', 'author', 'category', 'price', 'year'];

@Controller({ path: 'books', version: '1' })
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  findAll(
    @Query('category') category?: string,
    @Query('page') pageText = '1',
    @Query('limit') limitText = '10',
  ) {
    const page = Number(pageText);
    const limit = Number(limitText);

    if (!Number.isInteger(page) || page < 1) {
      throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
    }
    if (!Number.isInteger(limit) || limit < 1 || limit > MAX_LIMIT) {
      throw new BadRequestException(
        `limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`,
      );
    }

    return this.booksService.findAll(category, page, limit);
  }

  @Get('search')
  search(@Query('q') query?: string) {
    if (!query?.trim()) {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    return { data: this.booksService.search(query) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.booksService.findOne(id);
  }

  @Post()
  create(@Body() body: CreateBookDto) {
    this.validate(body as unknown as Record<string, unknown>, false);
    return this.booksService.create(body);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() body: UpdateBookDto) {
    this.validate(body as Record<string, unknown>, true);
    return this.booksService.update(id, body);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.booksService.remove(id);
  }

  private validate(body: Record<string, unknown>, partial: boolean): void {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      throw new BadRequestException('Body ต้องเป็น JSON object');
    }
    if (partial && Object.keys(body).length === 0) {
      throw new BadRequestException('ต้องส่งข้อมูลที่ต้องการแก้ไข');
    }
    for (const key of Object.keys(body)) {
      if (!BOOK_FIELDS.includes(key)) {
        throw new BadRequestException(`ไม่รองรับเขตข้อมูล ${key}`);
      }
    }
    if (!partial) {
      for (const key of BOOK_FIELDS) {
        if (!(key in body)) {
          throw new BadRequestException(`ต้องระบุ ${key}`);
        }
      }
    }

    this.validateText(body, 'title', 120);
    this.validateText(body, 'author', 80);
    this.validateText(body, 'category', 40);
    this.validateInteger(body, 'price', 0, 5000);
    this.validateInteger(body, 'year', 2550, 2569);
  }

  private validateText(
    body: Record<string, unknown>,
    field: string,
    maxLength: number,
  ): void {
    if (
      field in body &&
      (typeof body[field] !== 'string' ||
        body[field].trim().length < 1 ||
        body[field].length > maxLength)
    ) {
      throw new BadRequestException(
        `${field} ต้องเป็นข้อความความยาว 1 ถึง ${maxLength} อักขระ`,
      );
    }
  }

  private validateInteger(
    body: Record<string, unknown>,
    field: string,
    min: number,
    max: number,
  ): void {
    const value = body[field];
    if (
      field in body &&
      (!Number.isInteger(value) ||
        (value as number) < min ||
        (value as number) > max)
    ) {
      throw new BadRequestException(
        `${field} ต้องเป็นจำนวนเต็มระหว่าง ${min} ถึง ${max}`,
      );
    }
  }
}
