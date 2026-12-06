"use client";
import { useEffect, useState } from "react";
import { api } from "../../services/api";

export default function JobDetails({ params }) {
  const [job, setJob] = useState(null);

  useEffect(() => {
    api(`/jobs/${params.id}`).then(setJob);
  }, []);

  if (!job) return null;

  return (
    <div>
      <h2>{job.title}</h2>
      <p>{job.description}</p>
      <button onClick={() => api(`/applications/${job.id}`, "POST")}>Apply</button>
    </div>
  );
}
