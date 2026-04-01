import { Request, Response } from "express";
import { analyzeResumeService } from "../services/analyzeService";

export const analyzeResume = async (req: Request, res: Response) => {
  try {
    const { resumeText, jobDescription } = req.body;

    if (!resumeText || !jobDescription) {
      return res.status(400).json({
        success: false,
        message: "resumeText and jobDescription are required",
      });
    }

    const result = await analyzeResumeService(resumeText, jobDescription);

    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error("Analyze error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to analyze resume",
    });
  }
};