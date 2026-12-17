import mongoose from "mongoose";

export async function connectToDB(){
    try {
        const conn=await mongoose.connect(process.env.MONGODB_URL);
        console.log("MongoDB Connected: ", conn.connection.host)
    }catch(err){
        console.log("Error while connecting with MongoDB: ",err);
        process.exit(1);
    }
}