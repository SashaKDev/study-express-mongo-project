import {Request, Response} from 'express';
import {booksService} from "../../application/booksService";

export const deleteBookHandler = async (req: Request, res: Response) => {
    const foundBook = await booksService.findById(req.params.id);
    if (!foundBook) {
        res.sendStatus(404);
        return;
    }
    try {
        await booksService.deleteById(req.params.id);
    } catch (err) {
        res.sendStatus(500);
    }
    res.sendStatus(204);
}