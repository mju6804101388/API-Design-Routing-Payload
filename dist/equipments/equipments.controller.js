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
import { EquipmentsService } from './equipments.service.js';
const TYPES = ['camera', 'laptop', 'sensor', 'projector'];
const STATUSES = ['available', 'borrowed', 'repair'];
const MAX_LIMIT = 50;
let EquipmentsController = class EquipmentsController {
    service;
    constructor(service) {
        this.service = service;
    }
    findAll(type, status, page = '1', limit = '10') {
        if (type !== undefined && !TYPES.includes(type)) {
            throw new BadRequestException('type ต้องเป็น camera, laptop, sensor หรือ projector');
        }
        if (status !== undefined && !STATUSES.includes(status)) {
            throw new BadRequestException('status ต้องเป็น available, borrowed หรือ repair');
        }
        const pageNumber = Number(page);
        const limitNumber = Number(limit);
        if (!Number.isInteger(pageNumber) || pageNumber < 1) {
            throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
        }
        if (!Number.isInteger(limitNumber) ||
            limitNumber < 1 ||
            limitNumber > MAX_LIMIT) {
            throw new BadRequestException(`limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`);
        }
        return this.service.findAll(type, status, pageNumber, limitNumber);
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
    validate(body, partial) {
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
            if (!(key in body))
                throw new BadRequestException(`ต้องระบุ ${key}`);
        }
        if ('name' in body &&
            (typeof body.name !== 'string' ||
                body.name.trim().length < 1 ||
                body.name.length > 120)) {
            throw new BadRequestException('name ต้องเป็นข้อความความยาว 1 ถึง 120 อักขระ');
        }
        if ('type' in body &&
            (typeof body.type !== 'string' ||
                !TYPES.includes(body.type))) {
            throw new BadRequestException('type ต้องเป็น camera, laptop, sensor หรือ projector');
        }
        if ('status' in body &&
            (typeof body.status !== 'string' ||
                !STATUSES.includes(body.status))) {
            throw new BadRequestException('status ต้องเป็น available, borrowed หรือ repair');
        }
        if ('pricePerDay' in body &&
            (!Number.isInteger(body.pricePerDay) ||
                body.pricePerDay < 0 ||
                body.pricePerDay > 5000)) {
            throw new BadRequestException('pricePerDay ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5000');
        }
        if ('year' in body &&
            (!Number.isInteger(body.year) ||
                body.year < 2550 ||
                body.year > 2569)) {
            throw new BadRequestException('year ต้องเป็นจำนวนเต็มตั้งแต่ 2550 ถึง 2569');
        }
    }
};
__decorate([
    Get(),
    __param(0, Query('type')),
    __param(1, Query('status')),
    __param(2, Query('page')),
    __param(3, Query('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object, Object]),
    __metadata("design:returntype", void 0)
], EquipmentsController.prototype, "findAll", null);
__decorate([
    Get('search'),
    __param(0, Query('q')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], EquipmentsController.prototype, "search", null);
__decorate([
    Get(':id'),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], EquipmentsController.prototype, "findOne", null);
__decorate([
    Post(),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Function]),
    __metadata("design:returntype", void 0)
], EquipmentsController.prototype, "create", null);
__decorate([
    Patch(':id'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Function]),
    __metadata("design:returntype", void 0)
], EquipmentsController.prototype, "update", null);
__decorate([
    Delete(':id'),
    HttpCode(204),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], EquipmentsController.prototype, "remove", null);
EquipmentsController = __decorate([
    Controller({ path: 'equipments', version: '1' }),
    __metadata("design:paramtypes", [EquipmentsService])
], EquipmentsController);
export { EquipmentsController };
//# sourceMappingURL=equipments.controller.js.map