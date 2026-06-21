import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
const seedDatas = async () => {
  try {
    await connectDB();
    

  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};
seedDatas();


