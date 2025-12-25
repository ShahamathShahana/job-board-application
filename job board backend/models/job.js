import mongoose from "mongoose";


const jobSchema = new mongoose.Schema({
title: { type: String, required: true },
company: { type: String, required: true },
salary: { type: String },
 category: { type: String },
description: { type: String, required: true },
createdAt: { type: Date, default: Date.now }
});


export default mongoose.model("Jobs", jobSchema);