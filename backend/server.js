// const express=require('express');
import express from "express";
import { connectToDB } from "./config/db.js";
import dotenv from "dotenv";
import User from "./models/user.model.js";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import cors from "cors";

dotenv.config();

const app =express();
const PORT=process.env.PORT || 5000;

//MiddleWare
app.use(express.json());
app.use(cookieParser());
app.use(cors({origin:process.env.CLINT_URL,credentials:true}));


app.get("/",(req,res)=>{
    res.send("Hello world!!!");
})

app.post("/api/signup",async (req,res)=>{
    const {username,email,password}=req.body;
    try{
        if(!username ||!email ||!password){
            throw new Error("All fields are required!")
        }
        const emailExist=await User.findOne({email});
        const usernameExist=await User.findOne({username});
        if(emailExist){
            return res.status(400).send({message:"Email already Exist!"});
        }
        if(usernameExist){
            return res.status(400).send({message:"Username already Exist!"});
        }

        //Hashing Password
        const hashedPassword=await bcryptjs.hash(password,10);
        const userDoc=await User.create({
            username,
            email,
            password:hashedPassword,
        });

        //JWT
        if(userDoc){
            //jwt.sign(payload,secret,options)
            const token=jwt.sign({id:userDoc._id},process.env.JWT_SECRET,{expiresIn:"7d",});
            res.cookie("token",token,{
                httpOnly:true,
                secure:process.env.NODE_ENV ==="production",
                sameSite:"strict",
            })
        }
        return res.status(200).send({message:"successfully sent.", user:userDoc})
    }catch(err){
        console.log("Ran into a error while signing up: ",err);
        return res.status(400).json({message:err.message,Error:err.message});
    }
})

app.post("/api/login/", async(req,res)=>{
    const {username,password}=req.body;
    try{
        const userDoc=await User.findOne({username});
        if(!userDoc){
            return res.status(400).json({message:"Invalid Credentials!"});
        }
        const isPasswordValid=await bcryptjs.compareSync(password,userDoc.password);
        if(!isPasswordValid){
            return res.status(400).json({message:"Invalid Credentials! Wrong password!)"});
        }

        //JWT
        if(isPasswordValid && userDoc){
            const token= jwt.sign({id:userDoc},process.env.JWT_SECRET,{expiresIn:"7d",});
            res.cookie("token",token,{
                httpOnly:true,
                secure:process.env.NODE_ENV==="production",
                sameSite:"strict",
            })
        }
        return res.status(200).json({user:userDoc,message:"User logged in successfully."})
    }catch(err){
        console.log("Ran into a Error while Logging in: ",err);
        res.status(400).json({message:"Ran into a Error while Logging in.",Error:err})
    }
})

app.get("/api/fetch-user",async(req,res)=>{
    const {token}=req.cookies;
    if(!token){
        return res.status(401).json({message:"No token provided"})
    }
    try{
        const decoded=jwt.verify(token,process.env.JWT_SECRET);
        if(!decoded){
            return res.status(401).json({message:"Invalid Token"})
        }
        const userDoc=await User.findById(decoded.id).select("-password");
        if(!userDoc){
            return res.status(400).json({message:"No User Found!"});
        }
        res.status(200).json({user:userDoc,message:"User Found."});
    }catch(err){
        console.log("Error while fetching for User: ",err);
        return req.status(400).json({message:"Error while fetching for User.",Error:err.message})
    }
})

app.post("/api/logout",async (req,res)=>{
    res.clearCookie("token");
    res.status(200).json({message:"Loggedout successfully."})
})

app.listen(PORT,()=>{
    connectToDB();
    console.log(`Server is running on http://localhost:${PORT}`)
})