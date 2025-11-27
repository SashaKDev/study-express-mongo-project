import {param} from "express-validator";


export const idValidation = param('id')
    .isString()
    .withMessage('Must be a string')
    .isMongoId()
    .withMessage('Must be a mongo id')