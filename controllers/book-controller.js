const { BookModel, UserModel } = require("../models");
const IssuedBook =  require("../dto/book-dto");

exports.getAllBooks = async (req,res) => {
    const books = await BookModel.find()

    if(books.length === 0){
        return res.status.json({
            success: false,
            message: "No Books in the system"
        })
    }
    res.status(200).json({
    sucess: true,
    data: books
    })
}


exports.getSingleBookById = async(req,res) => {
    const {id} = req.params;
    const book = await BookModel.findById(id)

    if(!book){
        return res.status(404).json({
            success: false,
            message: `Book not Found with id: ${id}`
        })
    }
    res.status(200).json({
        success: true,
        data: book
    })
}


exports.getAllIssuedBooks = async(req,res) => {
    const users = await UserModel.find({
        issuedbook: {$exists: true},
    }).populate("issuedBook")
    
    const issuedBooks = users.map((each) => {
        return new IssuedBook(each);
    });
    if(issuedBooks.length === 0){
        return res.status(404).json({
            success: false,
            message: "No issued books found"
        })
    }

    res.status(200).json({
        success: true,
        data: issuedBooks
    })
}


exports.addNewBook = async(req,res) => {
    const {data} = req.body;

    if(!data || Object.keys(data).length === 0){
        return res.status(400).json({
            success: false,
            message: "Please provide the data to add a new book"
        })
    }
    await BookModel.create(data);
   

    const allBooks = await BookModel.find();
    res.status(201).json({
       success: true,
       message: "Book added successfully",
       data: allBooks  
    });
}    


exports.updateBookByID = async(req,res) => {
    const {id} = req.params;
    const {data} = req.body;

    if(!data || Object.keys(data).length === 0){
        return res.status(400).json({
            success: false,
            message: "Please provide the data to update"
        })
    }
    const updatedBook = await  BookModel.findOneAndUpdate(
        {_id: id},
        data,
        {new: true}
    )
    if(!updatedBook){
        return res.status(404).json({
            success: false,
            message: "Book not found for id: ${id}"
        })
    }
    res.status(200).json({
        success: true,
        message: "Book Updated Successfully",
        data: updatedBook
    })
}


exports.deleteBookByID = async(req,res) => {
    const {id} = req.params;
    const book = await BookModel.findById(id);
    if(!book){
        return res.status(404).json({
            success: false,
            message: "Book Not Found for id: ${id}"
        })
    }
    await BookModel.findByIdAndDelete(id);
    res.status(200).json({
        success: true,
        message: "Book Deleted Successfully"
    })
}