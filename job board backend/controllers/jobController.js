import Job from "../models/job.js";


// GET all jobs with search & pagination
// GET all jobs with search, category filter & pagination
export const getJobs = async (req, res) => {
	const { keyword, page = 1, category } = req.query;
	const limit = 5;

	// build query object based on provided query params
	const query = {};

	if (keyword) {
		query.title = { $regex: keyword, $options: "i" };
	}

	// if category is provided and not 'all', filter by exact category match
	if (category && category !== "all") {
		query.category = category;
	}

	const jobs = await Job.find(query)
		.limit(limit)
		.skip(limit * (page - 1));

	res.json(jobs);
};

// GET single job
export const getJobById = async (req, res) => {
const job = await Job.findById(req.params.id);
res.json(job);
};

// GET distinct job categories
export const getCategories = async (req, res) => {
	const categories = await Job.distinct("category");
	res.json(categories);
};


// POST new job
export const createJob = async (req, res) => {
try {
	const { title, company, description, location, salary, category } = req.body;
	// basic validation
	if (!title || !company || !description) {
		return res.status(400).json({ message: "title, company and description are required" });
	}

	const job = await Job.create({ title, company, description, location, salary, category });
	res.status(201).json(job);
} catch (err) {
	console.error(err);
	res.status(500).json({ message: "Failed to create job" });
}
};

// Seed sample jobs (for development/testing)
export const seedJobs = async (req, res) => {
	const sample = [
		{ title: "Frontend Developer", company: "Tech Innovators", location: "New York", salary: "$90,000", category: "Engineering", description: "Work on modern frontend frameworks and create pixel-perfect UIs." },
		{ title: "Backend Developer", company: "CodeBase Inc", location: "San Francisco", salary: "$110,000", category: "Engineering", description: "Develop robust backend systems and RESTful APIs." },
		{ title: "Data Scientist", company: "Data Insights", location: "Boston", salary: "$120,000", category: "Data", description: "Analyze complex data sets to drive business decisions." }
	];

	try {
		// optionally clear existing jobs if ?clear=true
		if (req.query.clear === "true") {
			await Job.deleteMany({});
		}
		const inserted = await Job.insertMany(sample);
		res.status(201).json(inserted);
	} catch (err) {
		console.error(err);
		res.status(500).json({ message: "Failed to seed jobs" });
	}
};