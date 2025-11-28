import {Request, Response} from 'express';
import {booksService} from "../../application/booksService";

export const getAllBooksHandler = async (req: Request, res: Response) => {

    const foundBook = await booksService.findAll()
    res
        .status(200)
        .json(foundBook)
}