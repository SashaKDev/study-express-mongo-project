import {query} from 'express-validator';

enum booksSortFields {
    title = 'title',
    description = 'description',
    author = 'author',
    year = 'year',
}

const DEFAULT_PAGE_NUMBER = 1;
const DEFAULT_PAGE_SIZE = 10;
const DEFAULT_SORT_DIRECTION = 'desc';

const pageNumberValidation = query('pageNumber')
    .default(DEFAULT_PAGE_NUMBER)
    .isInt({min: 1})
    .withMessage('pageNumber must be INT greater than 0')
    .toInt();

const pageSizeValidation = query('pageSize')
    .default(DEFAULT_PAGE_SIZE)
    .isInt({min: 1, max: 100})
    .withMessage('pageSize must be INT from 1 to 100')
    .toInt();

const sortByValidation = query('sortBy')
    .default(Object.values(booksSortFields)[0])
    .isIn(Object.values(booksSortFields))
    .withMessage('sortBy value error');

const sortDirectionValidation = query('sortDirection')
    .default(DEFAULT_SORT_DIRECTION)
    .isIn(['desc', 'asc'])
    .withMessage('sortDirection must be asc or desc');

export const paginationAndSortingValidation = [
    pageNumberValidation,
    pageSizeValidation,
    sortByValidation,
    sortDirectionValidation,
]


