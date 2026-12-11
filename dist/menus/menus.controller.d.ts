import { MenusService } from './menus.service.js';
import type { CreateMenuDto } from './dto/create-menu.dto.js';
import type { UpdateMenuDto } from './dto/update-menu.dto.js';
export declare class MenusController {
    private readonly service;
    constructor(service: MenusService);
    findAll(shop?: string, maxPriceText?: string, pageText?: string, limitText?: string): {
        data: import("./menus.data.js").Menu[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    search(q?: string): {
        data: import("./menus.data.js").Menu[];
    };
    findOne(id: number): import("./menus.data.js").Menu;
    create(body: CreateMenuDto): import("./menus.data.js").Menu;
    update(id: number, body: UpdateMenuDto): import("./menus.data.js").Menu;
    remove(id: number): void;
    private validate;
}
