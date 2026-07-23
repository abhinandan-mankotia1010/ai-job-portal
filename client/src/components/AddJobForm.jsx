import { useState } from "react";

function AddJobForm({ onAddJob }) {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("Bangalore");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !company) return alert("Please fill in all fields!");

    const newJob = {
      id: Date.now(),
      title,
      company,
      location,
    };

    onAddJob(newJob);

    // Reset input fields
    setTitle("");
    setCompany("");
    setLocation("Bangalore");
  };

  return (
    <form className="add-job-form" onSubmit={handleSubmit}>
      <h3>Post a New Job</h3>
      <div className="form-inputs">
        <input
          type="text"
          placeholder="Job Title (e.g. DevOps Engineer)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Company Name (e.g. Netflix)"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
        <select value={location} onChange={(e) => setLocation(e.target.value)}>
          <option value="Bangalore">Bangalore</option>
          <option value="Hyderabad">Hyderabad</option>
          <option value="Remote">Remote</option>
        </select>
        <button type="submit">Post Job</button>
      </div>
    </form>
  );
}

export default AddJobForm;