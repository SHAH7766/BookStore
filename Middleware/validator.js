import { body, param, query, validationResult } from "express-validator";

export const validateRequest = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
};

export const validateNewBook = [
    body("title")
        .trim()
        .notEmpty().withMessage("Title is required")
        .isLength({ min: 2 }).withMessage("Title must be at least 2 characters long"),
    body("author")
        .trim()
        .notEmpty().withMessage("Author is required")
        .isLength({ min: 2 }).withMessage("Author must be at least 2 characters long"),
    body("price")
        .notEmpty().withMessage("Price is required")
        .isFloat({ gt: 0 }).withMessage("Price must be a positive number"),
    body("isbn")
        .trim()
        .notEmpty().withMessage("ISBN is required")
        .isISBN().withMessage("ISBN must be valid"),
    body("publishDate")
        .optional({ nullable: true })
        .isISO8601().withMessage("Publish date must be a valid ISO date"),
    body("userId")
        .optional()
        .isMongoId().withMessage("Invalid user ID"),
    validateRequest,
];

export const validateUpdateBook = [
    body("title")
        .optional()
        .trim()
        .notEmpty().withMessage("Title cannot be empty")
        .isLength({ min: 2 }).withMessage("Title must be at least 2 characters long"),
    body("author")
        .optional()
        .trim()
        .notEmpty().withMessage("Author cannot be empty")
        .isLength({ min: 2 }).withMessage("Author must be at least 2 characters long"),
    body("price")
        .optional()
        .isFloat({ gt: 0 }).withMessage("Price must be a positive number"),
    body("isbn")
        .optional()
        .trim()
        .isISBN().withMessage("ISBN must be valid"),
    body("publishDate")
        .optional({ nullable: true })
        .isISO8601().withMessage("Publish date must be a valid ISO date"),
    body("userId")
        .optional()
        .isMongoId().withMessage("Invalid user ID"),
    validateRequest,
];

export const validateBookId = [
    param("id")
        .trim()
        .notEmpty().withMessage("Book ID is required")
        .isMongoId().withMessage("Invalid book ID"),
    validateRequest,
];

export const validateSearchPagination = [
    query("page")
        .optional()
        .isInt({ min: 1 }).withMessage("Page must be a positive integer"),
    query("limit")
        .optional()
        .isInt({ min: 1, max: 100 }).withMessage("Limit must be between 1 and 100"),
    query("search")
        .optional()
        .trim(),
    validateRequest,
];
