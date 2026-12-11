var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { BadRequestException, Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post, Query, } from '@nestjs/common';
import { BookingsService } from './bookings.service.js';
const ROOMS = ['R301', 'R302', 'R401', 'R402'];
let BookingsController = class BookingsController {
    service;
    constructor(service) {
        this.service = service;
    }
    findAll(room, date, pageText = '1', limitText = '10') {
        if (room !== undefined && !ROOMS.includes(room))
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
    search(q) {
        if (!q?.trim())
            throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
        return { data: this.service.search(q) };
    }
    findOne(id) {
        return this.service.findOne(id);
    }
    create(body) {
        this.validate(body, false);
        return this.service.create(body);
    }
    update(id, body) {
        this.validate(body, true);
        return this.service.update(id, body);
    }
    remove(id) {
        this.service.remove(id);
    }
    isValidDate(value) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(value))
            return false;
        const parsed = new Date(`${value}T00:00:00.000Z`);
        return (!Number.isNaN(parsed.valueOf()) &&
            parsed.toISOString().slice(0, 10) === value);
    }
    validate(body, partial) {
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
                if (!(key in body))
                    throw new BadRequestException(`ต้องระบุ ${key}`);
        if ('room' in body &&
            (typeof body.room !== 'string' ||
                !ROOMS.includes(body.room)))
            throw new BadRequestException('room ต้องเป็น R301, R302, R401 หรือ R402');
        if ('bookedBy' in body &&
            (typeof body.bookedBy !== 'string' ||
                body.bookedBy.trim().length < 1 ||
                body.bookedBy.length > 80))
            throw new BadRequestException('bookedBy ต้องยาว 1 ถึง 80 อักขระ');
        if ('date' in body &&
            (typeof body.date !== 'string' || !this.isValidDate(body.date)))
            throw new BadRequestException('date ต้องเป็นวันที่จริงรูปแบบ YYYY-MM-DD');
        if ('startHour' in body &&
            (!Number.isInteger(body.startHour) ||
                body.startHour < 8 ||
                body.startHour > 18))
            throw new BadRequestException('startHour ต้องเป็นจำนวนเต็มระหว่าง 8 ถึง 18');
        if ('hours' in body &&
            (!Number.isInteger(body.hours) ||
                body.hours < 1 ||
                body.hours > 4))
            throw new BadRequestException('hours ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 4');
    }
};
__decorate([
    Get(),
    __param(0, Query('room')),
    __param(1, Query('date')),
    __param(2, Query('page')),
    __param(3, Query('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object, Object]),
    __metadata("design:returntype", void 0)
], BookingsController.prototype, "findAll", null);
__decorate([
    Get('search'),
    __param(0, Query('q')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], BookingsController.prototype, "search", null);
__decorate([
    Get(':id'),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], BookingsController.prototype, "findOne", null);
__decorate([
    Post(),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Function]),
    __metadata("design:returntype", void 0)
], BookingsController.prototype, "create", null);
__decorate([
    Patch(':id'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Function]),
    __metadata("design:returntype", void 0)
], BookingsController.prototype, "update", null);
__decorate([
    Delete(':id'),
    HttpCode(204),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], BookingsController.prototype, "remove", null);
BookingsController = __decorate([
    Controller({ path: 'bookings', version: '1' }),
    __metadata("design:paramtypes", [BookingsService])
], BookingsController);
export { BookingsController };
//# sourceMappingURL=bookings.controller.js.map