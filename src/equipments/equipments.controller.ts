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
import type { EquipmentStatus, EquipmentType } from './equipments.data.js';
import { EquipmentsService } from './equipments.service.js';
import type { CreateEquipmentDto } from './dto/create-equipment.dto.js';
import type { UpdateEquipmentDto } from './dto/update-equipment.dto.js';

const TYPES: EquipmentType[] = ['camera', 'laptop', 'sensor', 'projector'];
const STATUSES: EquipmentStatus[] = ['available', 'borrowed', 'repair'];
const MAX_LIMIT = 50;

@Controller({ path: 'equipments', version: '1' })
export class EquipmentsController {
  constructor(private readonly service: EquipmentsService) {}

  @Get()
  findAll(
    @Query('type') type?: string,
    @Query('status') status?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    if (type !== undefined && !TYPES.includes(type as EquipmentType)) {
      throw new BadRequestException(
        'type ต้องเป็น camera, laptop, sensor หรือ projector',
      );
    }
    if (status !== undefined && !STATUSES.includes(status as EquipmentStatus)) {
      throw new BadRequestException(
        'status ต้องเป็น available, borrowed หรือ repair',
      );
    }
    const pageNumber = Number(page);
    const limitNumber = Number(limit);
    if (!Number.isInteger(pageNumber) || pageNumber < 1) {
      throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
    }
    if (
      !Number.isInteger(limitNumber) ||
      limitNumber < 1 ||
      limitNumber > MAX_LIMIT
    ) {
      throw new BadRequestException(
        `limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`,
      );
    }
    return this.service.findAll(type, status, pageNumber, limitNumber);
  }

  @Get('search')
  search(@Query('q') q?: string) {
    if (!q?.trim())
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    return { data: this.service.search(q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Post()
  create(@Body() body: CreateEquipmentDto) {
    this.validate(body as unknown as Record<string, unknown>, false);
    return this.service.create(body);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateEquipmentDto,
  ) {
    this.validate(body as Record<string, unknown>, true);
    return this.service.update(id, body);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.service.remove(id);
  }

  private validate(body: Record<string, unknown>, partial: boolean): void {
    const fields = ['name', 'type', 'status', 'pricePerDay', 'year'];
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      throw new BadRequestException('Body ต้องเป็น JSON object');
    }
    if (partial && Object.keys(body).length === 0)
      throw new BadRequestException('ต้องส่งข้อมูลที่ต้องการแก้ไข');
    for (const key of Object.keys(body)) {
      if (!fields.includes(key))
        throw new BadRequestException(`ไม่รองรับเขตข้อมูล ${key}`);
    }
    const required = partial ? [] : fields;
    for (const key of required) {
      if (!(key in body)) throw new BadRequestException(`ต้องระบุ ${key}`);
    }
    if (
      'name' in body &&
      (typeof body.name !== 'string' ||
        body.name.trim().length < 1 ||
        body.name.length > 120)
    ) {
      throw new BadRequestException('name ต้องเป็นข้อความความยาว 1 ถึง 120 อักขระ');
    }
    if (
      'type' in body &&
      (typeof body.type !== 'string' ||
        !TYPES.includes(body.type as EquipmentType))
    ) {
      throw new BadRequestException(
        'type ต้องเป็น camera, laptop, sensor หรือ projector',
      );
    }
    if (
      'status' in body &&
      (typeof body.status !== 'string' ||
        !STATUSES.includes(body.status as EquipmentStatus))
    ) {
      throw new BadRequestException(
        'status ต้องเป็น available, borrowed หรือ repair',
      );
    }
    if (
      'pricePerDay' in body &&
      (!Number.isInteger(body.pricePerDay) ||
        (body.pricePerDay as number) < 0 ||
        (body.pricePerDay as number) > 5000)
    ) {
      throw new BadRequestException('pricePerDay ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5000');
    }
    if (
      'year' in body &&
      (!Number.isInteger(body.year) ||
        (body.year as number) < 2550 ||
        (body.year as number) > 2569)
    ) {
      throw new BadRequestException('year ต้องเป็นจำนวนเต็มตั้งแต่ 2550 ถึง 2569');
    }
  }
}
