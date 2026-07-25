const express = require("express");
const {books} = require("../data/books.json");
const {users} = require("../data/users.json");

const { UserModel, BookModel } = require("../models/index");
const { getAllBooks, getSingleBookById, getAllIssuedBooks, addNewBook, updateBookByID, deleteBookByID } = require("../controllers/book-controller");

const router = express.Router();

/** 
 * Route: /books
 * Method: GET
 * Description: Get all the list of books in the systems
 * Access: Public
 * Parameters: None
 */
// router.get('/',(req,res) =>{
//     res.status(200).json({
//         success: true,
//         data: books
//     })
// })
router.get('/', getAllBooks)

/**
 * Route: /books/:id
 * Method: GET
 * Description: Get a specific book by ID
 * Access: Public
 * Parameters: id (URL parameter)
 */
// router.get('/:id',(req,res) =>{
//     const {id} = req.params;

//     //Check if the book exists
//     const book = books.find((each)=>each.id == id);
//     if(!book){
//         return res.status(404).json({
//             success: false,
//             message: `Book not Found with id: ${id}`
//         })
//     }
//     res.status(200).json({
//         success: true,
//         data: book
//     })
// })
router.get('/:id',getSingleBookById)

/**
 * Route: /books
 * Method: POST
 * Description: Create a new book
 * Access: Public
 * Parameters: None
 */
// router.post('/',(req,res) => {
//     //req.body is used to get the data from the request body
//     const {id,name,author,genre,price,publisher} = req.body;

//     //Check if all the fields are provided
//     if(!id || !name || !author || !genre || !price || !publisher){
//         return res.status(400).json({
//             success: false,
//             message: "Please provide all the fields"
//         })
//     }

//     //Check if the book already exists
//     const book = books.find((each)=>each.id == id);
//     if(book){
//         return res.status(409).json({
//             success: false,
//             message: `Book already exists with id: ${id}`
//         })
//     }

//     //Add the new book to the books array
//     books.push({id,name,author,genre,price,publisher});
//     res.status(201).json({
//         success: true,
//         message: "Book added successfully",
//         data: {id,name,author,genre,price,publisher}
//     })
// })
router.post('/', addNewBook);


/**
 * Route: /books/:id
 * Method: PUT
 * Description: Update a specific book by ID
 * Access: Public
 * Parameters: id (URL parameter)
 */
// router.put('/:id', (req, res) => {
//     const {id} = req.params;
//     const {data} = req.body;

//     if(!data){
//         return res.status(400).json({
//             success: false,
//             message: "Please provide the data to update"
//         })
//     }

//     //Check if the book exists
//     const book = books.find((each) => each.id == id);
//     if(!book){
//         return res.status(404).json({
//             success: false,
//             message: `Book not Found with id: ${id}`
//         })
//     }

//     //Update the book details
//     //With spread operator we can update the book details with the new data provided in the request body
//     const updatedBook = books.map((each) => {
//         if(each.id == id){
//             return {
//                 ...book, 
//                 ...data};
//         }
//         return each;
//     });
//     res.status(200).json({
//         success: true,
//         message: "Book updated successfully",
//         data: updatedBook
//     })
// })
router.put('/:id', updateBookByID);

/**
 * Route: /books/:id
 * Method: DELETE
 * Description: Delete a specific book by ID
 * Access: Public
 * Parameters: id (URL parameter)
 */
// router.delete('/:id', (req, res) => {
//     const {id} = req.params;

//     //Check if the book exists
//     const book = books.find((each) => each.id == id);
//     if(!book){
//         return res.status(404).json({
//             success: false,
//             message: `Book not Found with id: ${id}`
//         })
//     }

//     //Remove the book from the books array
//     const updatedBooks = books.filter((each) => each.id != id);
    
//     res.status(200).json({
//         success: true,
//         message: "Book deleted successfully",
//         data: updatedBooks
//     })
// })
router.delete('/:id', deleteBookByID);

/**
 * Route: /books/issued/by-users
 * Method: GET
 * Description: Get all the issued books
 * Access: Public
 * Parameters: None
 */
// router.get('/issued/by-users', (req, res) => {
    
//     const usersWithIssuedBooks = users.filter((each) => {
//         if(each.issuedbook){
//             return each;
//         }
//     }) 
//     const issuedBooks = [];
//     usersWithIssuedBooks.forEach((each) => {
//         const book = books.find((book) => book.id == each.issuedbook);

//         book.issuedBy = each.name;
//         book.issuedDate = each.issuedDate;
//         book.returnDate = each.returnDate;

//         issuedBooks.push(book);
//     })
//     if(issuedBooks.length === 0){
//         return res.status(404).json({
//             success: false,
//             message: "No issued books found"
//         })
//     }

//     res.status(200).json({
//         success: true,
//         data: issuedBooks
//     })
// });
router.get('/issued/by-users', getAllIssuedBooks)


module.exports = router;