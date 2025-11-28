import {Book} from "../types/types";
import {booksRepository} from "../repositories/booksRepository";
import {WithId} from "mongodb";


export const booksService = {

    async findAll(): Promise<WithId<Book>[]> {
        return await booksRepository.findAll();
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