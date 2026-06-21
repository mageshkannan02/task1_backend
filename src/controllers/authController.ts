import { Student, Teacher } from "../models/index.ts";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
const JWT_SECRET=process.env.JWT_SECRET || "shhh";
export const register = async (req: any, res: any) => {
  try {
    const { email, password, name } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }
    const existingStudent = await Student.findOne({ email });
    if (existingStudent) {
      return res.status(400).json({ message: "Student already exists" });
    }
    const student = await Student.create({
      name,
      email,
      password: await bcrypt.hash(password, 10),
    });

    res.status(201).json({
      success: true,
      message: "Student registered successfully",
      data: student,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
};
export const studentLogin = async (req: any, res: any) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }
    const student = await Student.findOne({ email }).populate("roleId");
    if (!student) {
      return res.status(400).json({ message: "Student not found" });
    }
    const isPasswordValid = await bcrypt.compare(password, student.password);
    if (!isPasswordValid) {
      return res.status(400).json({ message: "Invalid password" });
    }
    const role_name=(student.roleId as any)?.name;
    const token= jwt.sign({
        name:student.name,
        email:student.email,
        role:role_name,
        _id:student._id
    },JWT_SECRET,{
        expiresIn:"1d"  
    })
     
    res.status(200).json({
      success: true,
      message: "Student logged in successfully",
      token
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const registerTeacher = async (req: any, res: any) => {
  try {
    const { email, password, name } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }
    const existingTeacher = await Teacher.findOne({ email });
    if (existingTeacher) {
      return res.status(400).json({ message: "Teacher already exists" });
    }
    const teacher = await Teacher.create({
      name,
      email,
      password: await bcrypt.hash(password, 10),
    });

    res.status(201).json({
      success: true,
      message: "Teacher registered successfully",
      data: teacher,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
};
export const teacherLogin = async (req: any, res: any) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }
    const teacher = await Teacher.findOne({ email });
    if (!teacher) {
      return res.status(400).json({ message: "Teacher not found" });
    }
    const isPasswordValid = await bcrypt.compare(password, teacher.password);
    if (!isPasswordValid) {
      return res.status(400).json({ message: "Invalid password" });
    }
    const token= jwt.sign({
      name:teacher.name,
      email:teacher.email,
      _id:teacher._id
  },JWT_SECRET,{
      expiresIn:"1d"  
  })
   
  res.status(200).json({
    success: true,
    message: "Teacher logged in successfully",
    token
  });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
};
