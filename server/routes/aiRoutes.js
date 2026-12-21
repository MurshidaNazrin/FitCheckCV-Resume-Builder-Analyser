import express from "express";
import protect from "../middlewares/authmiddleware.js";
import { enhanceJobDescription, enhanceProfessionalSummary, uploadResume,
analyzeResumeATS} from "../controllers/aiController.js";


const aiRouter = express.Router();

aiRouter.post('/enhance-pro-sum', protect, enhanceProfessionalSummary);
aiRouter.post('/enhance-job-desc', protect, enhanceJobDescription);
aiRouter.post('/upload-resume', protect, uploadResume);
aiRouter.post('/analyze-resume-ats', protect,analyzeResumeATS);



export default aiRouter;