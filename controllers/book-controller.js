const { BookModel, UserModel } = require("../models");
const IssuedBook =  require("../dto/book-dto");

// Former way for methoda and function writing
// const getAllBooks = () => {
// }

// const getSingleBookById = () => {
// }

// module.exports = {
//     getAllBooks,
//     getSingleBookById
// } 

// Another way to export the methods whether 10 or 100

// 1.router.get('/',(req,res) =>{
//     res.status(200).json({
//         success: true,
//         data: books
//     })
// })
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

// 2. router.get('/:id',(req,res) =>{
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

// 3. router.get('/issued/by-users', (req, res) => {
    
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

// 4. router.post('/',(req,res) => {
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
exports.addNewBook = async(req,res) => {
    const {data} = req.body;

    if(!data || Object.keys(data).length === 0){
        return res.status(400).json({
            success: false,
            message: "Please provide the data to add a new book"
        })
    }
    await BookModel.create(data);
    //res.status(201).json({
    //    success: true,
    //    message: "Book added successfully",
    //    data: data
    //})

    const allBooks = await BookModel.find();
    res.status(201).json({
       success: true,
       message: "Book added successfully",
       data: allBooks  
    });
}    

// 5. router.put('/:id', (req, res) => {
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

// 6. router.delete('/:id', (req, res) => {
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