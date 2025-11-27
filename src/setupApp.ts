import express, {Express} from "express";
import {SETTINGS} from "./core/settings";
import {booksRouter} from "./books/router/booksRouter";


export const setupApp = (app: Express): Express => {

    app.get('/', (req, res) => {
        res.status(200).json("all good");
    });

    app.use(express.json());

    app.use(SETTINGS.BOOKS_PATH, booksRouter);

    return app
}