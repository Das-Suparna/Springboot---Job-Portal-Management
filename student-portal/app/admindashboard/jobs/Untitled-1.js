"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

const BASE_URL = "http://localhost:8080/api";

export default function JobDetail() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [form, setForm] = useState({ candidateId: "", resumeUrl: "", coverLetter: "" });
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch(`${BASE_URL}/jobs`)
      .then(res => res.json())
      .then(data => {
        const jobFound = data.find(j => j.id === parseInt(id));
        setJob(jobFound);
      });
  }, [id]);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
const handleSubmit = async (e) => {
    e.preventDefault();

    // 👇 fallback dummy data
    const payload = {
      jobId: form.jobId || 1,
      candidateId: form.candidateId || 1,
      resumeUrl: form.resumeUrl || "dummy_resume.pdf",
      coverLetter: form.coverLetter || "Dummy cover letter",
      status: "APPLIED"
    };

    try {
      const res = await fetch("http://localhost:8080/api/applications/apply", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      console.log("Saved:", data);
      alert("Application submitted");
    } catch (err) {
      console.error(err);
      alert("Error submitting application");
    }
  };
if (!job) return <div>Loading...</div>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">{job.title}</h1>
      <p>{job.description}</p>
      <p className="text-sm text-gray-500">{job.company_name} - {job.location}</p>

      <h2 className="text-xl mt-4 mb-2">Apply for this job</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2 max-w-md">
        <input
          type="number"
          name="candidateId"
          placeholder="Candidate ID"
          value={form.candidateId}
          onChange={handleChange}
          required
          className="border p-2 rounded"
        />
        <input
          type="text"
          name="resumeUrl"
          placeholder="Resume URL"
          value={form.resumeUrl}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <textarea
          name="coverLetter"
          placeholder="Cover Letter"
          value={form.coverLetter}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">
          Submit
        </button>
      </form>
      {message && <p className="mt-2 text-green-600">{message}</p>}
    </div>
  );
}