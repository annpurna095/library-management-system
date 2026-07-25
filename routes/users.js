const express = require("express");
const {users} = require("../data/users.json");
const { getAllUsers, getSingleUserById, addNewUser, updateUserById, deleteUserById, getSubscriptionDetailsById } = require("../controllers/user-controller");

const router = express.Router();

/** Route: /users
 * Method: GET
 * Description: Get all the list of users in the systems
 * Access: Public
 * Parameters: None
 */
// router.get('/',(req,res) =>{
//     res.status(200).json({
//         success: true,
//         data: users
//     })
// })
router.get('/', getAllUsers);

/**
 * Route: /users/:id
 * Method: GET
 * Description: Get a specific user by ID
 * Access: Public
 * Parameters: id (URL parameter)
 */
// router.get('/:id',(req,res) =>{
//     const {id} = req.params;

//     //Check if the user exists
//     const user = users.find((each)=>each.id == id);
//     if(!user){
//         return res.status(404).json({
//             success: false,
//             message: `User not Found with id: ${id}`
//         })
//     }
//     res.status(200).json({
//         success: true,
//         data: user
//     })
// })
router.get('/:id', getSingleUserById);

/**
 * Route: /users
 * Method: POST
 * Description: Create/Register a new user
 * Access: Public
 * Parameters: None
 */
// router.post('/',(req,res) => {
//     //req.body is used to get the data from the request body
//     const {id,name,surname,email,subscriptiontype,subscriptiondate} = req.body;
//     //Check if all the fields are provided
//     if(!id || !name || !surname || !email || !subscriptiontype || !subscriptiondate){
//         return res.status(400).json({
//             success: false,
//             message: "Please provide all the fields"
//         })
//     }
//     //Check if the user already exists
//     const user = users.find((each)=>each.id == id);
//     if(user){
//         return res.status(409).json({
//             success: false,
//             message: `User already exists with id: ${id}`
//         })
//     }
//     //Add the new user to the users array
//     users.push({id,name,surname,email,subscriptiontype,subscriptiondate});
//     res.status(201).json({
//         success: true,
//         message: "User created successfully"
//     })
// })
router.post('/', addNewUser);

/**
 * Route: /users/:id
 * Method: PUT
 * Description: Update a specific user by ID
 * Access: Public
 * Parameters: id (URL parameter)
 */
// router.put('/:id', (req,res) => {
//     const {id} = req.params;
//     const {data} = req.body;

//     //Check if the user exists
//     const user = users.find((each)=>each.id == id);
//     if(!user){
//         return res.status(404).json({
//             success: false,
//             message: `User not Found with id: ${id}`
//         })
//     }
    
//     //using spread operator to update the user data
//     const updateUser = users.map((each)=>{
//         if(each.id == id){
//             return {
//                 ...each, 
//                 ...data
//             }
//         }
//         return each;
//     });
//     res.status(200).json({
//         success: true,
//         data: updateUser,
//         message: "User updated successfully"
//     })
// })
router.put('/:id', updateUserById);

/**
 * Route: /users/:id
 * Method: DELETE
 * Description: Delete a specific user by ID
 * Access: Public
 * Parameters: id (URL parameter)
 */
// router.delete('/:id', (req,res) => {
//     const {id} = req.params;

//     //Check if the user exists
//     const user = users.find((each)=>each.id == id);
//     if(!user){
//         return res.status(404).json({
//             success: false,
//             message: `User not Found with id: ${id}`
//         })
//     }
//     //If user exists, delete the user from the users array
//     const updatedUsers = users.filter((each) => each.id != id);
//     res.status(200).json({
//         success: true,
//         data: updatedUsers,
//         message: "User deleted successfully"
//     })
// })
router.delete('/:id', deleteUserById);

/**
 * Route: /users/subscription-details/:id
 * Method: GET
 * Description: Get subscription details of a specific user by ID
 * Access: Public
 * Parameters: id (URL parameter)
 */
// router.get('/subscription-details/:id', (req, res) => {
//     const {id} = req.params;

//     //Check if the user exists
//     const user = users.find((each) => each.id == id);
//     if(!user){
//         return res.status(404).json({
//             success: false,
//             message: `User not Found with id: ${id}`
//         });
//     }

//     //Extract subscription details from the user object
//     const getDatedInDays = (data = '') => {
//         let date;
//         if(data){
//              date = new Date(data);
//         }else{
//             date = new Date();
//         }
//         let days = Math.floor(date/(1000 * 60 * 60 * 24));
//         return days;
//     }

//     const subscriptionType = (date) => {
//         if(user.subscriptiontype === 'Basic'){
//             date = date + 90; 
//         }else if(user.subscriptiontype === 'Standard'){
//             date = date + 180;
//         }else if(user.subscriptiontype === 'Premium'){
//             date = date + 365;
//         }    
//         return date;
//     }
//     //Calculate the subscription expiry date based on the subscription type
//     //Jan 1, 1970 is the UTC epoch date, which is used as a reference point for calculating time in JavaScript. 
//     //The getTime() method returns the number of milliseconds since this date
    
//     let currentDate = getDatedInDays();
//     let subscriptionDate = getDatedInDays(user.subscriptiondate);
//     let subscriptionExpiryDate = subscriptionType(subscriptionDate);
//     let returnDate = user.returndate ? getDatedInDays(user.returndate) : null;
    
    
//     const data ={
//         ...user,
//         subscriptionExpired: subscriptionExpiryDate < currentDate,

//         subscriptionDaysLeft: subscriptionExpiryDate < currentDate ? 0 : subscriptionExpiryDate - currentDate,
        

//         daysLeftForExpiration: returnDate!== null ? Math.max(returnDate - currentDate,0) :null,


//         returnDate: returnDate === null ? "No book issued" : returnDate < currentDate ? "Book return date has expired" : user.returndate,

//         fine: returnDate === null ? 0 : returnDate < currentDate ? (subscriptionExpiryDate <= currentDate ? 200 : 100) : 0 
//     }
    
//     res.status(200).json({
//         success: true,
//         data: data
//     })
// })
router.get('/subscription-details/:id', getSubscriptionDetailsById);



// Export the router to be used in index.js
module.exports = router;