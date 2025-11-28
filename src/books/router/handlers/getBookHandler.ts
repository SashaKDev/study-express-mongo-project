import {Request, Response} from 'express';
import {booksRepository} from "../../repositories/booksRepository";
import {booksService} from "../../application/booksService";

export const getBookHandler = async (req: Request, res: Response) => {
    const foundBook = await booksService.findById(req.params.id);
    if (!foundBook) {
        res.sendStatus(404);
        return;
    }
    res
        .status(200)
        .json(foundBook);
}