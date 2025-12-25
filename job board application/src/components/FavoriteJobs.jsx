const FavoriteJobs = () => {
  const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  return (
    <div>
      <h2>Favorite Jobs</h2>
      {favorites.map(job => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  );
};

export default FavoriteJobs;