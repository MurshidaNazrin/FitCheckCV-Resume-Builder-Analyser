import express from "express";
import protect from "../middlewares/authmiddleware.js";
import { enhanceJobDescription, enhanceProfessionalSummary, uploadResume,
analyzeResumeATS, getATSHistory, getATSHistoryById, deleteATSHistory} from "../controllers/aiController.js";


const aiRouter = express.Router();

aiRouter.post('/enhance-pro-sum', protect, enhanceProfessionalSummary);
aiRouter.post('/enhance-job-desc', protect, enhanceJobDescription);
aiRouter.post('/upload-resume', protect, uploadResume);
aiRouter.post('/analyze-resume-ats', protect,analyzeResumeATS);
aiRouter.get('/ats-history', protect, getATSHistory);
aiRouter.get('/ats-history/:historyId', protect, getATSHistoryById);
aiRouter.delete('/ats-history/:historyId', protect, deleteATSHistory);


export default aiRouter;