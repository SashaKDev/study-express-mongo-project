import express from "express";
import {getAllBooksHandler} from "./handlers/getAllBooksHandler";
import {getBookHandler} from "./handlers/getBookHandler";
import {createBookHandler} from "./handlers/createBookHandler";
import {deleteBookHandler} from "./handlers/deleteBookHandler";
import {idValidation} from "../../core/middlewares/validation/idValidation";
import {inputValidationResult} from "../../core/middlewares/validation/validationResult";
import {bookInputValidation} from "../validation/bookInputValidation";

export const booksRouter = express.Router({});

booksRouter.get('/', getAllBooksHandler);

booksRouter.get('/:id', idValidation, inputValidationResult, getBookHandler);

booksRouter.post('/', bookInputValidation, inputValidationResult, createBookHandler);

booksRouter.delete('/:id', idValidation, inputValidationResult, deleteBookHandler)