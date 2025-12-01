import {Book} from "../types/types";
import {booksRepository} from "../repositories/booksRepository";
import {WithId} from "mongodb";
import * as QueryString from "node:querystring";


export const booksService = {

    async findAll(pageSize: number, pageNumber: number, sortBy: string, sortDirection: string, searchNameTerm: string): Promise<WithId<Book>[]> {
        const skip = (pageNumber - 1) * pageSize;
        const limit = pageSize;
        return await booksRepository.findAll(skip, limit, sortBy, sortDirection, searchNameTerm);
    },

    async findById(id: string): Promise<WithId<Book> | null> {
        return await booksRepository.findById(id)
    },

    async create(book: Book): Promise<WithId<Book>> {
        return await booksRepository.create(book);
    },

    async deleteById(id: string): Promise<void> {
        await booksRepository.deleteById(id);
    }
}