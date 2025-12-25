import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Fetch all jobs
// Fetch jobs with optional query params: { keyword, category, page }
export const fetchJobs = (params = {}) => API.get("/jobs", { params });

// Fetch available categories
export const fetchCategories = () => API.get("/jobs/categories");

// Fetch single job
export const fetchJobById = (id) => API.get(`/jobs/${id}`);

// Create job
export const createJob = (jobData) => API.post("/jobs", jobData);
