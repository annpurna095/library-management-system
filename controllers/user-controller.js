const { UserModel, BookModel} = require('../models');


// 1.router.get('/',(req,res) =>{
//     res.status(200).json({
//         success: true,
//         data: users
//     })
// })
exports.getAllUsers = async(req,res) => {
    const users = await UserModel.find();

    if (!users || users.length === 0){
        return res.status(404).json({
            success: false,
            message: "No users found"
        });
    }
    res.status(200).json({
        success: true,
        data: users
    });    
}

//2.router.get('/:id',(req,res) =>{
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
exports.getSingleUserById = async(req,res) => {
    const {id} = req.params;
    const user = await UserModel.findById(id);
    // const user = await UserModel.findById({_id: id});
    // const user = await UserModel.findOne({_id:id});

    if(!user ) {
        return res.status(404).json({
            success: false,
            message: `User not Found with id: ${id}`
        });
    }
        res.status(200).json({
            success: true,
            data: user
    });
}

//3.router.post('/',(req,res) => {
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
exports.addNewUser = async(req,res) => {
    const {data} = req.body;

    if(!data || Object.keys(data).length === 0){
        return res.status(400).json({
            success: false,
            message: "Please provide the data to add a new user"
        })
    }
    await UserModel.create(data);
    const getAllUsers = await UserModel.find();
    res.status(201).json({
        success: true,
        message: "User created successfully",
        data: getAllUsers
    });

}

//4.router.put('/:id', (req,res) => {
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
exports.updateUserById = async(req,res) => {
    const {id} = req.params;
    const {data} = req.body;

    if(!data || Object.keys(data).length === 0){
        return res.status(400).json({
            success: false,
            message: "Please provide the data to update the user"
        });
    }
    const user = await UserModel.findById(id);
    if(!user){
        return res.status(404).json({
            success: false,
            message: `User Not Found for id: ${id}`
        })
    }
    const updateUser = await UserModel.findByIdAndUpdate(
        id,
        data, 
        {new: true});
        res.status(200).json({
            success: true,
            data: updateUser,
            message: "User updated successfully"
        });  
}

//5.router.delete('/:id', (req,res) => {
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
exports.deleteUserById = async(req,res) => {
    const {id} = req.params;
    const user = await UserModel.findById(id);
    
    if(!user){
        return res.status(404).json({
            success: false,
            message: `User not Found for Id: ${id}`
        });
    }
    await UserModel.findByIdAndDelete(id);
    return res.status(200).json({
        success: true,
        message: "User Deleted Successfully"
    });
}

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
exports.getSubscriptionDetailsById = async(req,res) => {
    const {id} = req.params;
    const user = await UserModel.findById(id);

    if(!user){
        return res.status(404).json({
            success: false,
            message: `User Not Found for ID: ${id}`
        });
    }
    const getDatedInDays = (data = '') => {
    let date;
        if(data){
             date = new Date(data);
        }else{
            date = new Date();
        }
        let days = Math.floor(date/(1000 * 60 * 60 * 24));
        return days;
    }

    const subscriptionType = (date) => {
        if(user.subscriptiontype === 'Basic'){
            date = date + 90; 
        }else if(user.subscriptiontype === 'Standard'){
            date = date + 180;
        }else if(user.subscriptiontype === 'Premium'){
            date = date + 365;
        }    
        return date;
    }
    //Calculate the subscription expiry date based on the subscription type
    //Jan 1, 1970 is the UTC epoch date, which is used as a reference point for calculating time in JavaScript. 
    //The getTime() method returns the number of milliseconds since this date
    
    let currentDate = getDatedInDays();
    let subscriptionDate = getDatedInDays(user.subscriptiondate);
    let subscriptionExpiryDate = subscriptionType(subscriptionDate);
    let returnDate = user.returndate ? getDatedInDays(user.returndate) : null;
    
    
    const data ={
        ...user,
        subscriptionExpired: subscriptionExpiryDate < currentDate,
        
        subscriptionDaysLeft: subscriptionExpiryDate < currentDate ? 0 : subscriptionExpiryDate - currentDate,
        
        daysLeftForExpiration: returnDate!== null ? Math.max(returnDate - currentDate,0) :null,
        
        returnDate: returnDate === null ? "No book issued" : returnDate < currentDate ? "Book return date has expired" : user.returndate,

        fine: returnDate === null ? 0 : returnDate < currentDate ? (subscriptionExpiryDate <= currentDate ? 200 : 100) : 0 
    }
    
    res.status(200).json({
        success: true,
        data: data
    })
}
