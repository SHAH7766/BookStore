import express from "express";
import {
    validateNewBook,
    validateUpdateBook,
    validateBookId,
    validateSearchPagination,
} from "../Middleware/validator.js";
import { Addbook, Getbooks, GetbookById, Updatebook, Deletebook } from "../Controllers/bookController.js";

const bookRouter = express.Router();

bookRouter.post("/addbook", validateNewBook, Addbook);
bookRouter.get("/books", validateSearchPagination, Getbooks);
bookRouter.get("/book/:id", validateBookId, GetbookById);
bookRouter.put("/book/:id", validateBookId, validateUpdateBook, Updatebook);
bookRouter.delete("/book/:id", validateBookId, Deletebook);

export default bookRouter;