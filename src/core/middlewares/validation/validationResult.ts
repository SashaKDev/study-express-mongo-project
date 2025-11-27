import {FieldValidationError, ValidationError, validationResult} from "express-validator";
import {NextFunction, Request, Response} from "express";

export const inputValidationResult = (req: Request, res: Response, next: NextFunction) => {

    const errorFormatter = (validationError: ValidationError) => {
        const fieldValidationError = validationError as FieldValidationError;
        return {
                msg: fieldValidationError.msg,
                path: fieldValidationError.path
        }
    }

    const errors = validationResult(req).formatWith(errorFormatter).array({onlyFirstError: true});

    if (errors.length > 0) {
        res.status(400).json(errors);
        return;
    }
    next();
}