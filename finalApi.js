import express from "express"
import mongoose from 'mongoose';
import 'dotenv/config';
import UserModel from "./model/UserModel.js";


const { PORT, DB_PASSWORD } = process.env;

// driver 
const dbURL = `mongodb+srv://nithin:${DB_PASSWORD}@cluster0.4njshze.mongodb.net/ecom`;

/*******************Controller functions***********************/

/*************************Users************************************/

const getAllUserHandler=  async function (req, res) {
    try {

        const userDataStore = await UserModel.find();
        if (userDataStore.length == 0) {
            throw new Error("No users are present")
        }
        res.status(200).json({
            status: "success",
            message: userDataStore
        })
    } catch (err) {
        res.status(404).json({
            status: "failure",
            message: err.message
        })
    }

}

const createUserHandler= async function (req, res) {
    try {
        const userDetails = req.body;
        // adding user to the file 
        const user = await UserModel.create(userDetails);

        res.status(200).json({
            status: "successfull",
            message: `added  the user `,
            user: user
        })
    } catch (err) {
        res.status(500).json({
            status: "failure",
            message: err.message
        })
    }

}

const getUserById= async function (req, res) {
    try {
        const userId = req.params.userId;
        const userDetails = await UserModel.findById(userId);

        if (userDetails == "no user found") {
            throw new Error(`user with ${userId} not found`);
        } else {
            res.status(200).json({
                status: "successfull",
                message: userDetails
            })
        }
    } catch (err) {
        res.status(404).json({
            status: "failure",
            message: err.message
        })
    }
}

const deleteUserHandler = async function(req,res){
    let {userId} = req.params;

    // implement delete operation
    let User = await UserModel.findByIdAndDelete(userId);

    try{
        res.status(200).json({
            status:"Deleted operation sucessfull",
            message:User
        })
    }catch(e){
        console.error(e);
        res.status(404).json({
            status:"failure",
            message:e.message
        })
    }

}


/*********************Products*********************************/



const checkInput = function (req, res, next) {
    
        const userDetails = req.body;
        const isEmpty = Object.keys(userDetails).length == 0;
        if (isEmpty) {
            res.status(400).json({
                status: "failure",
                message: "userDetails are empty"
            })
        } else {
            next();
        }
} 



// Rest Principles , MVC architecture, backend Routing
/****************************/
const app = express();

app.use(express.json());

app.use(checkInput)

/***********routes**************/
app.get("/api/user", getAllUserHandler);
app.post("/api/user", createUserHandler);
app.get("/api/user/:userId", getUserById);
app.delete("/api/user/:userId",deleteUserHandler)

// 404 route not found
app.use(function cb(req, res) {
    // console.log("");
    // response 
    res.status(404).json({
        status: "failure",
        message: " route not found"
    })
})

// server -> run on a port 

async function connection(){
     await  mongoose.connect(dbURL); 
     console.log("Connected to DB");

    app.listen(PORT, function () {
     console.log(`Server is listening to port ${PORT}`);
    })
}

connection();