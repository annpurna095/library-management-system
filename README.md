# library-management-system
        
    This is a library management API Backend for the management of users and the books

# Routes and the Endpoints

## /users
GET: Get all the list of the users in the system
POST: Create/Register a new user

## /users{id}
GET: Get a user by their ID
PUT: Updating a user by their ID
Delete: Deleting a user by their ID(check if the user still has an issued book) && {is there any fine/penalty to be collected}

## /user/subscription-details/{id}
GET: Get a user subscription details by their ID
    >>Date of subscription
    >>Valid till ?
    >>Fine if any ?

## /books
GET: Get all the books in the system
POST: Add a new book to the system

## /books/{id}
GET: Get a book by its ID
PUT: Update a book by its ID
Delete: Delete a book by its ID

## /book/issued
GET: Get all the issued books

## /books/issued/withFine
GET: Get all issued with their fine amount

### subscription types
   >> Basic (3 months)
   >> Standard (6 months)
   >> Premium (12 months)

>>If the user misses the renewal date,then user should be collected with $100

>>If a user misses his/her subscription,then user is expected to pay $100

>>If a user misses both renewal & subscription,then the collected amount should be $200

## Commands:
npm init
npm i express
npm i nodemon --save-dev
npm run dev -> to start the appl

npm i/npm install -> to restore node_modules and package-lock.json 

npm i mongoose
npm install mongodb
npm i dotenv
npm run dev

## MVC Architecture
    >> M: Model (Structure of our MongoDB)
    >> V: View (Frontend)
    >> C: Controllers (Brain/Logic of a route)

## DTO (Data Transfer Object)
