import { BooksService } from './books.service.js';
import type { CreateBookDto } from './dto/create-book.dto.js';
import type { UpdateBookDto } from './dto/update-book.dto.js';
export declare class BooksController {
    private readonly booksService;
    constructor(booksService: BooksService);
    findAll(category?: string, pageText?: string, limitText?: string): {
        data: import("./books.data.js").Book[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    search(query?: string): {
        data: import("./books.data.js").Book[];
    };
    findOne(id: number): import("./books.data.js").Book;
    create(body: CreateBookDto): import("./books.data.js").Book;
    update(id: number, body: UpdateBookDto): import("./books.data.js").Book;
    remove(id: number): void;
    private validate;
    private validateText;
    private validateInteger;
}
