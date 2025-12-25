import { useState } from "react";

const SearchFilter = ({ jobs, setFilteredJobs }) => {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");

  const handleFilter = () => {
    const filtered = jobs.filter(job =>
      job.title.toLowerCase().includes(title.toLowerCase()) &&
      job.location.toLowerCase().includes(location.toLowerCase())
    );
    setFilteredJobs(filtered);
  };

  return (
    <div className="filters">
      <input type="text" placeholder="Job Title" onChange={(e) => {
        setTitle(e.target.value);
        handleFilter();
      }} />
      <input type="text" placeholder="Location" onChange={(e) => {
        setLocation(e.target.value);
        handleFilter();
      }} />
    </div>
  );
};

export default SearchFilter;