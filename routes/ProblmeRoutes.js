import express from 'express';
import { protect } from '../middleware/middleware.js';
import { addSuggestion, createProblem, deleteMyProblem, getAllProblems, getMyProblems, getProblemById, updateMyProblem } from '../controller/Problem.js';

const router = express.Router();

router.post("/", protect, createProblem);
router.get("/", getAllProblems);
router.get("/my", protect, getMyProblems);
router.put("/my/:id", protect, updateMyProblem);
router.get("/:id", getProblemById);
router.post("/:id/suggest", protect, addSuggestion);
router.post("/:id/delete", protect, deleteMyProblem);

export default router;
