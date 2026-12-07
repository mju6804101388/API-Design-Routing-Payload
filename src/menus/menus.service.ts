import { Injectable, NotFoundException } from '@nestjs/common';
import type { Menu } from './menus.data.js';
import { menus } from './menus.data.js';
@Injectable()
export class MenusService {
  private readonly items: Menu[] = menus.map((item) => ({ ...item }));
  private nextId = 11;
  findAll(
    shop: string | undefined,
    maxPrice: number | undefined,
    page: number,
    limit: number,
  ) {
    const filtered = this.items.filter(
      (item) =>
        (!shop || item.shop === shop) &&
        (maxPrice === undefined || item.price <= maxPrice),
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
  search(q: string): Menu[] {
    const needle = q.trim().toLocaleLowerCase();
    return this.items.filter((item) =>
      `${item.name} ${item.shop}`.toLocaleLowerCase().includes(needle),
    );
  }
  findOne(id: number): Menu {
    const item = this.items.find((value) => value.id === id);
    if (!item) throw new NotFoundException(`ไม่พบเมนูรหัส ${id}`);
    return item;
  }
  create(input: Omit<Menu, 'id'>): Menu {
    const item = { id: this.nextId++, ...input };
    this.items.push(item);
    return item;
  }
  update(id: number, changes: Partial<Omit<Menu, 'id'>>): Menu {
    const item = this.findOne(id);
    Object.assign(item, changes);
    return item;
  }
  remove(id: number): void {
    const item = this.findOne(id);
    this.items.splice(this.items.indexOf(item), 1);
  }
}
