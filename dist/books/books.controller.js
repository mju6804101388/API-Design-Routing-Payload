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
import { BooksService } from './books.service.js';
const MAX_LIMIT = 50;
const BOOK_FIELDS = ['title', 'author', 'category', 'price', 'year'];
let BooksController = class BooksController {
    booksService;
    constructor(booksService) {
        this.booksService = booksService;
    }
    findAll(category, pageText = '1', limitText = '10') {
        const page = Number(pageText);
        const limit = Number(limitText);
        if (!Number.isInteger(page) || page < 1) {
            throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
        }
        if (!Number.isInteger(limit) || limit < 1 || limit > MAX_LIMIT) {
            throw new BadRequestException(`limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`);
        }
        return this.booksService.findAll(category, page, limit);
    }
    search(query) {
        if (!query?.trim()) {
            throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
        }
        return { data: this.booksService.search(query) };
    }
    findOne(id) {
        return this.booksService.findOne(id);
    }
    create(body) {
        this.validate(body, false);
        return this.booksService.create(body);
    }
    update(id, body) {
        this.validate(body, true);
        return this.booksService.update(id, body);
    }
    remove(id) {
        this.booksService.remove(id);
    }
    validate(body, partial) {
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
    validateText(body, field, maxLength) {
        if (field in body &&
            (typeof body[field] !== 'string' ||
                body[field].trim().length < 1 ||
                body[field].length > maxLength)) {
            throw new BadRequestException(`${field} ต้องเป็นข้อความความยาว 1 ถึง ${maxLength} อักขระ`);
        }
    }
    validateInteger(body, field, min, max) {
        const value = body[field];
        if (field in body &&
            (!Number.isInteger(value) ||
                value < min ||
                value > max)) {
            throw new BadRequestException(`${field} ต้องเป็นจำนวนเต็มระหว่าง ${min} ถึง ${max}`);
        }
    }
};
__decorate([
    Get(),
    __param(0, Query('category')),
    __param(1, Query('page')),
    __param(2, Query('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], BooksController.prototype, "findAll", null);
__decorate([
    Get('search'),
    __param(0, Query('q')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], BooksController.prototype, "search", null);
__decorate([
    Get(':id'),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], BooksController.prototype, "findOne", null);
__decorate([
    Post(),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Function]),
    __metadata("design:returntype", void 0)
], BooksController.prototype, "create", null);
__decorate([
    Patch(':id'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Function]),
    __metadata("design:returntype", void 0)
], BooksController.prototype, "update", null);
__decorate([
    Delete(':id'),
    HttpCode(204),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], BooksController.prototype, "remove", null);
BooksController = __decorate([
    Controller({ path: 'books', version: '1' }),
    __metadata("design:paramtypes", [BooksService])
], BooksController);
export { BooksController };
//# sourceMappingURL=books.controller.js.map