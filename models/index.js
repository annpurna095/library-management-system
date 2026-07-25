const UserModel = require('./user-model');
const BookModel = require('./book-model');

module.exports = {
    UserModel,
    BookModel
};

// This file serves as an index for the models in the library management system.
//  It imports the UserModel and BookModel from their respective files and exports them as an object, 
// allowing other parts of the application to easily access these models.
// It exports an object containing the UserModel and BookModel, which can be used in other parts of the application to interact with the user
//  and book data in the database.