import { Router } from "express";
import { authenticate } from "../middlewares/auth.ts";
import {
  getTeacherById,
  getAllTeachers,
  updateTeacher,
  deleteTeacher,
  markStudentAttendance,
} from "../controllers/teacherController.ts";

const router = Router();

router.get("/get/:id", authenticate, getTeacherById);
router.get("/getAll", authenticate, getAllTeachers);
router.put("/update/:id", authenticate, updateTeacher);
router.delete("/delete/:id", authenticate, deleteTeacher);
router.post("/attendance", authenticate, markStudentAttendance);

export default router;
