import type { Equipment } from './equipments.data.js';
export declare class EquipmentsService {
    private readonly items;
    private nextId;
    findAll(type: string | undefined, status: string | undefined, page: number, limit: number): {
        data: Equipment[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    search(q: string): Equipment[];
    findOne(id: number): Equipment;
    create(input: Omit<Equipment, 'id'>): Equipment;
    update(id: number, changes: Partial<Omit<Equipment, 'id'>>): Equipment;
    remove(id: number): void;
}
