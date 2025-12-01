import {Request, Response} from 'express';
import {booksService} from "../../application/booksService";

export const getAllBooksHandler = async (req: Request, res: Response) => {
    const pageSize = Number(req.query.pageSize);
    const pageNumber = Number(req.query.pageNumber);
    const sortBy = req.query.sortBy as string;
    const sortDirection = req.query.sortDirection as string;
    const searchNameTerm = req.query.searchNameTerm as string;
    const foundBook = await booksService.findAll(pageSize, pageNumber, sortBy, sortDirection, searchNameTerm)

    res
        .status(200)
        .json(foundBook)
}