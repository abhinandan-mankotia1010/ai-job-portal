import { useState } from "react";
import Navbar from "./components/Navbar";
import JobCard from "./components/JobCard";
import AddJobForm from "./components/AddJobForm";
import "./App.css";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("All");

  // Lift job data into React state
  const [jobsData, setJobsData] = useState([
    { id: 1, title: "Frontend Developer", company: "Google", location: "Bangalore" },
    { id: 2, title: "Backend Developer", company: "Microsoft", location: "Hyderabad" },
    { id: 3, title: "AI Engineer", company: "OpenAI", location: "Remote" },
    { id: 4, title: "Cybersecurity Analyst", company: "CrowdStrike", location: "Remote" },
    { id: 5, title: "Full Stack Developer", company: "Amazon", location: "Bangalore" },
    { id: 6, title: "Data Scientist", company: "Meta", location: "Hyderabad" },
  ]);

  // Handler function to add a new job to the list
  const handleAddJob = (newJob) => {
    setJobsData([newJob, ...jobsData]);
  };

  const filteredJobs = jobsData.filter((job) => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = selectedLocation === "All" || job.location === selectedLocation;
    return matchesSearch && matchesLocation;
  });

  return (
    <>
      <Navbar />

      <div className="container">
        <h1>Find Your Dream Job</h1>
        <p>Search thousands of jobs with the help of Artificial Intelligence.</p>

        <div className="filter-container">
          <input
            type="text"
            placeholder="Search jobs by title..."
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <select
            className="location-select"
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
          >
            <option value="All">All Locations</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Hyderabad">Hyderabad</option>
            <option value="Remote">Remote</option>
          </select>
        </div>

        {/* Add Job Form Component */}
        <AddJobForm onAddJob={handleAddJob} />
      </div>

      <div className="jobs">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))
        ) : (
          <p className="no-jobs">No jobs found matching your search.</p>
        )}
      </div>
    </>
  );
}

export default App;