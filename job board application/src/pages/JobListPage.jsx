import { useEffect, useState } from "react";
import JobCard from "../components/JobCard";
import jobs from "../Data/jobs.json"; // or fetch from mock API
import SearchFilter from "../components/SearchFilter";

const JobListPage = () => {
  const [filteredJobs, setFilteredJobs] = useState([]);

  useEffect(() => {
    setFilteredJobs(jobs); // Load jobs
  }, []);

 

  return (
    <div>
        <h1 style={{textAlign:"center"}} >Latest Job Openings</h1>
        <p style={{textAlign:"center"}} >Discover your next career opportunity from our curated list of positions</p>

        
      <SearchFilter jobs={jobs} setFilteredJobs={setFilteredJobs} />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </div>
    </div>

    
  );
};

export default JobListPage;