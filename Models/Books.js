import mongoose from "mongoose";

const bookschema = new mongoose.Schema({
    title: { type: String },
    price: { type: Number },
    author: { type: String },
    isbn: { type: String },
    publishDate: { type: Date },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: false,
    },
}, { timestamps: true });

const Book = mongoose.model("Book", bookschema);
export default Book;