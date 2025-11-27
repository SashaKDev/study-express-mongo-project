import {Request, Response} from 'express';
import {booksRepository} from "../../repositories/booksRepository";

export const getBookHandler = async (req: Request, res: Response) => {
    const foundBook = await booksRepository.findById(req.params.id);
    if (!foundBook) {
        res.sendStatus(404);
        return;
    }
    res
        .status(200)
        .json(foundBook);
}