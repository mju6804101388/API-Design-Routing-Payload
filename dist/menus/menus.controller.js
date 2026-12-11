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
import { MenusService } from './menus.service.js';
const CATEGORIES = ['rice', 'noodle', 'drink', 'dessert'];
let MenusController = class MenusController {
    service;
    constructor(service) {
        this.service = service;
    }
    findAll(shop, maxPriceText, pageText = '1', limitText = '10') {
        let maxPrice;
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
                if (!(key in body))
                    throw new BadRequestException(`ต้องระบุ ${key}`);
        if ('name' in body &&
            (typeof body.name !== 'string' ||
                body.name.trim().length < 1 ||
                body.name.length > 120))
            throw new BadRequestException('name ต้องยาว 1 ถึง 120 อักขระ');
        if ('shop' in body &&
            (typeof body.shop !== 'string' ||
                body.shop.trim().length < 1 ||
                body.shop.length > 60))
            throw new BadRequestException('shop ต้องยาว 1 ถึง 60 อักขระ');
        if ('category' in body &&
            (typeof body.category !== 'string' ||
                !CATEGORIES.includes(body.category)))
            throw new BadRequestException('category ต้องเป็น rice, noodle, drink หรือ dessert');
        if ('price' in body &&
            (!Number.isInteger(body.price) ||
                body.price < 10 ||
                body.price > 500))
            throw new BadRequestException('price ต้องเป็นจำนวนเต็มระหว่าง 10 ถึง 500');
        if ('spicyLevel' in body &&
            (!Number.isInteger(body.spicyLevel) ||
                body.spicyLevel < 0 ||
                body.spicyLevel > 5))
            throw new BadRequestException('spicyLevel ต้องเป็นจำนวนเต็มระหว่าง 0 ถึง 5');
    }
};
__decorate([
    Get(),
    __param(0, Query('shop')),
    __param(1, Query('maxPrice')),
    __param(2, Query('page')),
    __param(3, Query('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object, Object]),
    __metadata("design:returntype", void 0)
], MenusController.prototype, "findAll", null);
__decorate([
    Get('search'),
    __param(0, Query('q')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MenusController.prototype, "search", null);
__decorate([
    Get(':id'),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], MenusController.prototype, "findOne", null);
__decorate([
    Post(),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Function]),
    __metadata("design:returntype", void 0)
], MenusController.prototype, "create", null);
__decorate([
    Patch(':id'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Function]),
    __metadata("design:returntype", void 0)
], MenusController.prototype, "update", null);
__decorate([
    Delete(':id'),
    HttpCode(204),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], MenusController.prototype, "remove", null);
MenusController = __decorate([
    Controller({ path: 'menus', version: '1' }),
    __metadata("design:paramtypes", [MenusService])
], MenusController);
export { MenusController };
//# sourceMappingURL=menus.controller.js.map