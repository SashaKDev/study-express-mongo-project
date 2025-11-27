import {Request, Response} from 'express';
import {Book} from "../../types/types";
import {booksCollection} from "../../../db/mongoDb";
import {booksRepository} from "../../repositories/booksRepository";

export const createBookHandler = async (req: Request, res: Response) => {
    const newBook: Book = {
        title: req.body.title,
        description: req.body.description,
        author: req.body.author,
        year: req.body.year
    }
    const insertedBook = await booksRepository.create(newBook);
    res
        .status(201)
        .json(insertedBook);
}