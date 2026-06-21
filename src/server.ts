import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import { connectDB } from "./config/db.js"
import apiRouter from "./routes/index.ts";
dotenv.config();
const app=express()
app.use(express.json())
app.use(cors())

app.use((req:any,res:any,next:any)=>{
    console.log(`${req.method} ${req.url}`);
    
    next()
})
app.use("/api", apiRouter);
connectDB();


app.listen(process.env.PORT || 3000,()=>{
    console.log(`Server is running on port ${process.env.PORT || 3000}`)
})
