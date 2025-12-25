import { useNavigate } from "react-router-dom";

const JobCard = ({ job }) => {
  const navigate = useNavigate();

  const toggleFavorite = () => {
    let favs = JSON.parse(localStorage.getItem("favorites")) || [];
    if (favs.find(j => j.id === job.id)) {
      favs = favs.filter(j => j.id !== job.id);
    } else {
      favs.push(job);
    }
    localStorage.setItem("favorites", JSON.stringify(favs));
  };

  return (
    <div className="">
      <div className="bg-white rounded-lg shadow p-5 flex flex-col justify-between h-full">
        <div>
          <h3 className="text-lg font-semibold text-gray-800">{job.title}</h3>
          <p className="text-sm text-gray-600 mt-0">Company: <span className="font-medium text-gray-700">{job.company}</span></p>
          <p className="text-sm text-gray-600 mt-0">Location: <span className="font-medium text-gray-700">{job.location}</span></p>
          <p className="text-sm text-gray-600 mt-0">Salary: <span className="font-medium text-gray-700">{job.salary}</span></p>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <button
            className="btn primary w-full h-12 px-6  rounded-md bg-blue-600 text-white hover:bg-blue-700"
            onClick={() => navigate(`/details/${job.id}`)}
          >
            View Details
          </button>
          {/* keep favorite logic available for later UI */}
          {/* <button className="text-sm text-gray-500" onClick={toggleFavorite}>★ Favorite</button> */}
        </div>
      </div>
    </div>
  );
};

export default JobCard;