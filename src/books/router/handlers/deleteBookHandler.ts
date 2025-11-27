import {Request, Response} from 'express';
import {booksCollection} from "../../../db/mongoDb";
import {ObjectId} from "mongodb";
import {booksRepository} from "../../repositories/booksRepository";

export const deleteBookHandler = async (req: Request, res: Response) => {
    const foundBook = await booksRepository.findById(req.params.bookId);
    if (!foundBook) {
        res.sendStatus(404);
        return;
    }
    try {
        await booksRepository.deleteById(req.params.bookId);
    } catch (err) {
        res.sendStatus(500);
    }
    res.sendStatus(204);
}