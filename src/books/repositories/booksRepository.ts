import {Book} from "../types/types";
import {ObjectId, WithId} from 'mongodb'
import {booksCollection} from "../../db/mongoDb";

export const booksRepository = {

    async findAll(skip: number, limit: number, sortBy: string, sortDirection: string, searchNameTerm: string): Promise<WithId<Book>[]> {
        const sortDirectionNumber = sortDirection === 'desc' ? -1 : 1;
        let filter = {};
        if(searchNameTerm){
            filter = { title: { $regex: searchNameTerm, $options: "i" } }
        }
        return await booksCollection
            .find(filter)
            .sort({ [sortBy]: sortDirectionNumber })
            .skip(skip)
            .limit(limit)
            .toArray();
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