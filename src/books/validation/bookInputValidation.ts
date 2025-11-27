import {body} from "express-validator";

const titleValidation = body('title')
    .isString()
    .withMessage('Title must be string')
    .trim()
    .isLength({min: 1, max: 50})
    .withMessage('Invalid title length')

const descriptionValidation = body('description')
    .isString()
    .withMessage('Description must be string')
    .trim()
    .isLength({min: 1, max: 500})
    .withMessage('Invalid description length')

const authorValidation = body('author')
    .isString()
    .withMessage('Author must be string')
    .trim()
    .isLength({min: 1, max: 50})
    .withMessage('Invalid author length')

const yearValidation = body('year')
    .isInt()
    .withMessage('Year must be number')

export const bookInputValidation = [
    titleValidation,
    descriptionValidation,
    authorValidation,
    yearValidation
]
