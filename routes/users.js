const express = require("express");
const {users} = require("../data/users.json");
const { getAllUsers, getSingleUserById, addNewUser, updateUserById, deleteUserById, getSubscriptionDetailsById } = require("../controllers/user-controller");

const router = express.Router();


router.get('/', getAllUsers);

router.get('/:id', getSingleUserById);


router.post('/', addNewUser);


router.put('/:id', updateUserById);


router.delete('/:id', deleteUserById);


router.get('/subscription-details/:id', getSubscriptionDetailsById);



// Export the router to be used in index.js
module.exports = router;