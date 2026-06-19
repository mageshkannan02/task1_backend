import { Teacher ,Student,Attendance} from "../models/index.js";

export const getTeacherById = async (req: any, res: any) => {
  try {
    const teacherId = req?.params?.id;
    if (!teacherId) {
      return res.status(400).json({ message: "TeacherID is required" });
    }
    const teacher = await Teacher.findOne({
      _id: teacherId,
      isDeleted: false,
    }).populate("organizationId");
    if (!teacher) {
      return res.status(404).json({ message: "Teacher not found" });
    }
    if (teacher && teacher?.isDeleted) {
      return res.status(404).json({ message: "Teacher not found" });
    }
    res.json({message:"Teacher fetched successfully",teacher});
  } catch (error) {
    res.status(500).json({ message: "Error fetching teacher", error });
  }
};

export const getAllTeachers = async (req: any, res: any) => {
  try {
    const teachers = await Teacher.find({ isDeleted: false });
    if (teachers.length === 0) {
      return res.status(404).json({ message: "No teachers found" });
    }
    res.json({message:"Teachers fetched successfully",teachers});
  } catch (error) {
    res.status(500).json({ message: "Error fetching teachers", error });
  }
};
export const updateTeacher = async (req: any, res: any) => {
    try {
        const teacherId = req?.params?.id;
        const updateData = req.body;
        const updatedTeacher = await Teacher.findByIdAndUpdate(
            teacherId,
            updateData,
            { new: true },
        );
        if (!updatedTeacher) {
            return res.status(404).json({ message: "Teacher not found" });
        }
        res.json({message:"Teacher updated successfully",teacher:updatedTeacher});
    } catch (error) {
        res.status(500).json({ message: "Error updating teacher", error });
    }
};
export const deleteTeacher = async (req: any, res: any) => {
  try {
    const teacherId = req?.params?.id;
    if (!teacherId) {
      return res.status(400).json({ message: "Teacher ID is required" });
    }
    const deletedTeacher = await Teacher.findOne({
      _id: teacherId,
      isDeleted: false,
    });
    if (!deletedTeacher) {
      return res.status(404).json({ message: "Teacher not found" });
    }
    await Teacher.findByIdAndUpdate(teacherId, { isDeleted: true });
    res.json({ message: "Teacher deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting teacher", error });
  }
};
export const markStudentAttendance=async(req:any,res:any)=>{
    const  transaction=await Student.startSession();
    transaction.startTransaction();
    try{
        const {studentIds,teacherId}=req.body;
        if(!teacherId) return res.status(400).json({message:"TeacherID is required"});
        if(!studentIds || studentIds.length===0){
            return res.status(400).json({message:"StudentIDs are required"});
        }
        for(const studentId of studentIds){
            const student=await Student.findOne({_id:studentId,isDeleted:false});
            if(!student) throw new Error(`Student with ID ${studentId} not found`);
            const attendance=await Attendance.create({studentId:student._id,markedBy:teacherId,status:"present",date:new Date()});
            if(!attendance) throw new Error(`Failed to mark attendance for student with ID ${studentId}`);
            student.totalXP+=10;
            await student.save({session:transaction});
            
        }
        res.json({message:" Attendance marked successfully"});
    } catch(error){ 
        await transaction.abortTransaction();
        res.status(500).json({ message: "Error marking student attendance", error });
    }
}
