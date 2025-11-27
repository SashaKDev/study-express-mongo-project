import {Book} from "../types/types";
import {ObjectId, WithId} from 'mongodb'
import {booksCollection} from "../../db/mongoDb";

export const booksRepository = {

    async findAll(): Promise<WithId<Book>[]> {
        return await booksCollection.find().toArray();
    },

    async findById(id: string): Promise<WithId<Book> | null> {
        return booksCollection.findOne({_id: new ObjectId(id)});
    },

    async deleteById(id: string): Promise<void> {
        const result = await booksCollection.deleteOne({_id: new ObjectId(id)});
        if (result.deletedCount === 0) {
            throw new Error(`Book doesn't exist`);
        }
    },

    async create (book: Book): Promise<WithId<Book>> {
        const insertResult = await booksCollection.insertOne(book);
        return {...book, _id: insertResult.insertedId}
    }

}