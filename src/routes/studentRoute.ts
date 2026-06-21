import {Router} from "express"
import { authenticate } from "../middlewares/auth.ts";
import {
  createStudent,
  getStudentById,
  getAllStudents,
  updateStudent,
  deleteStudent,
  dailyFeedback,
} from "../controllers/studentController.ts";

const router = Router();

router.post("/create", createStudent);
router.get("/get/:id", authenticate, getStudentById);
router.get("/getAll", authenticate, getAllStudents);
router.put("/update/:id", authenticate, updateStudent);
router.delete("/delete/:id", authenticate, deleteStudent);
router.post("/feedback", authenticate, dailyFeedback);

export default router;