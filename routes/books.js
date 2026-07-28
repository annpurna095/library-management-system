const express = require("express");
const {books} = require("../data/books.json");
const {users} = require("../data/users.json");

const { UserModel, BookModel } = require("../models/index");
const { getAllBooks, getSingleBookById, getAllIssuedBooks, addNewBook, updateBookByID, deleteBookByID } = require("../controllers/book-controller");

const router = express.Router();

router.get('/', getAllBooks)

router.get('/:id',getSingleBookById)

router.post('/', addNewBook);

router.put('/:id', updateBookByID);


router.delete('/:id', deleteBookByID);

router.get('/issued/by-users', getAllIssuedBooks)


module.exports = router;