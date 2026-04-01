import { Router } from "express";
import { analyzeResume } from "../controllers/analyzeController";

const router = Router();

router.post("/analyze-resume", analyzeResume);

export default router;