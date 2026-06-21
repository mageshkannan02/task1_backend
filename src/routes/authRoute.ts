import { Router } from "express";
import {
  register,
  studentLogin,
  registerTeacher,
  teacherLogin,
} from "../controllers/authController.ts";

const router = Router();
router.post("/register", register);
router.post("/login", studentLogin);
router.post("/teacher/register", registerTeacher);
router.post("/teacher/login", teacherLogin);

export default router;
