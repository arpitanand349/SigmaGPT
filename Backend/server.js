import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import chatRoute from "./routes/Chat.js"


const app=express();
const port =8080;


app.use(express.json());
app.use(cors());

app.use("/api",chatRoute);

app.listen(port,()=>{
    console.log(`Server is running on ${port}..`);
    connectDB();
});


const connectDB = async()=>{
    console.log(process.env.MONGO_URI);
    
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connection to DB successful..");
    }catch(e){
        console.log("Failed to coonnect to Db..",e);   
    }
}

