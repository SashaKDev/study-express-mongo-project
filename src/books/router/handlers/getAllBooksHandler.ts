import {Request, Response} from 'express';
import {booksRepository} from "../../repositories/booksRepository";

export const getAllBooksHandler = async (req: Request, res: Response) => {

    const foundBook = await booksRepository.findAll()
    res
        .status(200)
        .json(foundBook)
}