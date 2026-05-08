import Book from "../Models/Books.js";
import User from "../Models/User.js";

export const Addbook = async (req, res) => {
    try {
        const { title, author, price, isbn, publishDate, userId } = req.body;
        const bookData = { title, author, price, isbn, publishDate };

        if (userId) {
            const user = await User.findById(userId);
            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }
            bookData.user = userId;
        }

        const newbook = new Book(bookData);
        await newbook.save();

        if (userId) {
            await User.findByIdAndUpdate(userId, { $addToSet: { books: newbook._id } });
        }

        res.status(201).json({ message: "Book added successfully", newbook });
    } catch (error) {
        res.status(500).json({ message: "Failed to add book", error: error.message });
    }
};

export const Getbooks = async (req, res) => {
    try {
        const page = parseInt(req.query.page, 10) || 1;
        const limit = parseInt(req.query.limit, 10) || 10;
        const search = req.query.search ? req.query.search.trim() : "";

        const filter = {};
        if (search) {
            filter.$or = [
                { title: { $regex: search, $options: "i" } },
                { author: { $regex: search, $options: "i" } },
                { isbn: { $regex: search, $options: "i" } },
            ];
        }

        const total = await Book.countDocuments(filter);
        const books = await Book.find(filter)
            .populate("user", "name email role")
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit);

        res.status(200).json({
            message: "Books retrieved successfully",
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
            },
            books,
        });
    } catch (error) {
        res.status(500).json({ message: "Failed to retrieve books", error: error.message });
    }
};

export const GetbookById = async (req, res) => {
    try {
        const { id } = req.params;
        const book = await Book.findById(id).populate("user", "name email role");
        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }
        res.status(200).json({ message: "Book retrieved successfully", book });
    } catch (error) {
        res.status(500).json({ message: "Failed to retrieve book", error: error.message });
    }
};

export const Updatebook = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, author, price, isbn, publishDate, userId } = req.body;

        const existingBook = await Book.findById(id);
        if (!existingBook) {
            return res.status(404).json({ message: "Book not found" });
        }

        if (userId && String(existingBook.user) !== userId) {
            const user = await User.findById(userId);
            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }
            if (existingBook.user) {
                await User.findByIdAndUpdate(existingBook.user, { $pull: { books: existingBook._id } });
            }
            await User.findByIdAndUpdate(userId, { $addToSet: { books: existingBook._id } });
        }

        const updateData = { title, author, price, isbn, publishDate };
        if (userId !== undefined) {
            updateData.user = userId;
        }

        const updatedbook = await Book.findByIdAndUpdate(id, updateData, {
            new: true,
            runValidators: true,
        }).populate("user", "name email role");

        res.status(200).json({ message: "Book updated successfully", updatedbook });
    } catch (error) {
        res.status(500).json({ message: "Failed to update book", error: error.message });
    }
};

export const Deletebook = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedbook = await Book.findByIdAndDelete(id);
        if (!deletedbook) {
            return res.status(404).json({ message: "Book not found" });
        }
        if (deletedbook.user) {
            await User.findByIdAndUpdate(deletedbook.user, { $pull: { books: deletedbook._id } });
        }
        res.status(200).json({ message: "Book deleted successfully", deletedbook });
    } catch (error) {
        res.status(500).json({ message: "Failed to delete book", error: error.message });
    }
};
