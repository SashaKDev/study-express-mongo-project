import {Request, Response} from 'express';
import {Book} from "../../types/types";
import {booksService} from "../../application/booksService";

export const createBookHandler = async (req: Request, res: Response) => {
    const newBook: Book = {
        title: req.body.title,
        description: req.body.description,
        author: req.body.author,
        year: req.body.year
    }
    const insertedBook = await booksService.create(newBook);
    res
        .status(201)
        .json(insertedBook);
}