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
import type { MenuCategory } from './menus.data.js';
import { MenusService } from './menus.service.js';
import type { CreateMenuDto } from './dto/create-menu.dto.js';
import type { UpdateMenuDto } from './dto/update-menu.dto.js';
const CATEGORIES: MenuCategory[] = ['rice', 'noodle', 'drink', 'dessert'];
@Controller({ path: 'menus', version: '1' })
export class MenusController {
  constructor(private readonly service: MenusService) {}
  @Get()
  findAll(
    @Query('shop') shop?: string,
    @Query('maxPrice') maxPriceText?: string,
    @Query('page') pageText = '1',
    @Query('limit') limitText = '10',
  ) {
    let maxPrice: number | undefined;
    if (maxPriceText !== undefined) {
      maxPrice = Number(maxPriceText);
      if (!Number.isInteger(maxPrice) || maxPrice < 0)
        throw new BadRequestException('maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }
    const page = Number(pageText);
    const limit = Number(limitText);
    if (!Number.isInteger(page) || page < 1)
      throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
    if (!Number.isInteger(limit) || limit < 1 || limit > 50)
      throw new BadRequestException('limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50');
    return this.service.findAll(shop, maxPrice, page, limit);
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
  @Post() create(@Body() body: CreateMenuDto) {
    this.validate(body as unknown as Record<string, unknown>, false);
    return this.service.create(body);
  }
  @Patch(':id') update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateMenuDto,
  ) {
    this.validate(body as Record<string, unknown>, true);
    return this.service.update(id, body);
  }
  @Delete(':id') @HttpCode(204) remove(
    @Param('id', ParseIntPipe) id: number,
  ): void {
    this.service.remove(id);
  }
  private validate(body: Record<string, unknown>, partial: boolean) {
    const fields = ['name', 'shop', 'category', 'price', 'spicyLevel'];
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
      'name' in body &&
      (typeof body.name !== 'string' ||
        body.name.trim().length < 1 ||
        body.name.length > 120)
    )
      throw new BadRequestException('name ต้องยาว 1 ถึง 120 อักขระ');
    if (
      'shop' in body &&
      (typeof body.shop !== 'string' ||
        body.shop.trim().length < 1 ||
        body.shop.length > 60)
    )
      throw new BadRequestException('shop ต้องยาว 1 ถึง 60 อักขระ');
    if (
      'category' in body &&
      (typeof body.category !== 'string' ||
        !CATEGORIES.includes(body.category as MenuCategory))
    )
      throw new BadRequestException(
        'category ต้องเป็น rice, noodle, drink หรือ dessert',
      );
    if (
      'price' in body &&
      (!Number.isInteger(body.price) ||
        (body.price as number) < 10 ||
        (body.price as number) > 500)
    )
      throw new BadRequestException('price ต้องเป็นจำนวนเต็มระหว่าง 10 ถึง 500');
    if (
      'spicyLevel' in body &&
      (!Number.isInteger(body.spicyLevel) ||
        (body.spicyLevel as number) < 0 ||
        (body.spicyLevel as number) > 5)
    )
      throw new BadRequestException('spicyLevel ต้องเป็นจำนวนเต็มระหว่าง 0 ถึง 5');
  }
}
