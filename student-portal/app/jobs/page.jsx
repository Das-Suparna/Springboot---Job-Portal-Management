"use client";

import { useEffect, useState } from "react";
import { getJobs } from "../services/api";
import JobCard from "../components/JobCard";

export default function JobsPage() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    getJobs()
      .then(setJobs)
      .catch(err => alert(err.message));
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Available Jobs</h1>
      {jobs.map(job => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  );
}
