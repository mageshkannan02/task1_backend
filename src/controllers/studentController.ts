import {
  Student,Feedback,XPTransaction
} from "../models/index.js";
export const createStudent=async(req:any,res:any)=>{
  try {
    const { name, email, classId, roleId, organizationId, gradeId } = req.body;
    const student = await Student.create({
      name,
      email,
      classId,
      roleId,
      gradeId,
      organizationId
    });
    res.status(201).json(student);
  } catch (error) {
    res.status(500).json({ message: "Error creating student", error });
  }
};

export const getStudentById = async (req: any, res: any) => {
  try {
    const studentId = req?.params?.id;
    if (!studentId) {
      return res.status(400).json({ message: "Student ID is required" });
    }
    const student = await Student.findOne({ _id: studentId, isDeleted: false })
      .populate("classId")
      .populate("roleId")
      .populate("organizationId")
      .populate("gradeId");
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    if (student && student?.isDeleted) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: "Error fetching student", error });
  }
};
export const getAllStudents = async (req: any, res: any) => {
  try {
    const students = await Student.find({ isDeleted: false });
    if(students?.length === 0){
      return res.status(404).json({ message: "No students found" });
    }
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: "Error fetching students", error });
  }
};
export const updateStudent = async (req: any, res: any) => {
  try {
    const studentId = req?.params?.id;
    const updateData = req.body;
    const updatedStudent = await Student.findByIdAndUpdate(
      studentId,
      updateData,
      { new: true },
    );
    if (!updatedStudent) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json(updatedStudent);
  } catch (error) {
    res.status(500).json({ message: "Error updating student", error });
  }
};
export const deleteStudent = async (req: any, res: any) => {
  try {
    const studentId = req?.params?.id;
    if (!studentId) {
      return res.status(400).json({ message: "Student ID is required" });
    }
    const deletedStudent = await Student.findOne({
      _id: studentId,
      isDeleted: false,
    });
    if (!deletedStudent) {
      return res.status(404).json({ message: "Student not found" });
    }
    deletedStudent.isDeleted = true;
    await deletedStudent.save();
    res.json({ message: "Student deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting student", error });
  }
};
export const dailyFeedback = async (req: any, res: any) => {
  try {
    const {  feedback ,studentId} = req.body;
    let currentDate = new Date(); 
    if(!studentId){
        return res.status(400).json({ message: "Student ID is required" });
    }
    if(!feedback || feedback?.length() === 0){
        return res.status(400).json({ message: "Feedback is required" });

    }
    const isStudentExist = await Student.findOne({ _id: studentId, isDeleted: false });
    if (!isStudentExist) {
      return res.status(404).json({ message: "Student not found" });
    }
    const xpPointsAddition = 10;
    isStudentExist.totalXP += xpPointsAddition;
    await XPTransaction.create({
        studentId: studentId,
        points: xpPointsAddition,
        reason: "Daily feedback submission",
    });
    await isStudentExist.save();
    const createFeedback= await Feedback.create({
        studentId:studentId,
        comment:feedback,
        feedbackDate:currentDate
    });
    if(!createFeedback){
        return res.status(500).json({ message: "Failed to submit feedback" });
    }
    res.json({message:"Feedback submitted successfully",feedback:createFeedback});
  }
   catch (error) {
    res.status(500).json({ message: "Error submitting feedback", error });
  }
}


