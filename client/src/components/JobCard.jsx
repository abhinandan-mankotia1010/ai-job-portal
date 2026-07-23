import { useState } from "react";

function JobCard({ job }) {
  // Local state to track whether this specific job has been applied to
  const [isApplied, setIsApplied] = useState(false);

  return (
    <div className="card">
      <h2>{job.title}</h2>
      <p>Company: {job.company}</p>
      <p>Location: {job.location}</p>
      
      <button 
        onClick={() => setIsApplied(true)}
        className={isApplied ? "btn-applied" : ""}
        disabled={isApplied}
      >
        {isApplied ? "Applied ✅" : "Apply"}
      </button>
    </div>
  );
}

export default JobCard;