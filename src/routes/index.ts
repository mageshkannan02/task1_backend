import { Router } from "express";
import studentRouter from "./studentRoute.ts";
import authRouter from "./authRoute.ts";
import teacherRouter from "./teacherRoute.ts";

const router = Router();

router.use("/student", studentRouter);
router.use("/auth", authRouter);
router.use("/teacher", teacherRouter);

export default router;
