import express from "express";
import { getJobs, getJobById, createJob, getCategories, seedJobs } from "../controllers/jobController.js";


const router = express.Router();


router.get("/", getJobs);
router.get("/categories", getCategories);
router.get("/:id", getJobById);
router.post("/", createJob);
// dev-only: seed sample jobs (POST /api/jobs/seed?clear=true)
router.post("/seed", seedJobs);


export default router;