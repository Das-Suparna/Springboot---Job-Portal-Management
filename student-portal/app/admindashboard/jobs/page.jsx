/*
"use client";

 import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
 import "@fortawesome/fontawesome-free/css/all.min.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
export default function JobsPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await fetch("http://localhost:8080/api/jobs");  
        const data = await res.json();
        setJobs(data);
      } catch (err) {
        console.error("Failed to fetch jobs:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  if (loading) return <p>Loading jobs...</p>;
  if (jobs.length === 0) return <p>No jobs found.</p>;

  return (
<div className="flex min-h-screen bg-gray-100">
      
      <aside className="w-64 bg-white shadow-md p-6 flex flex-col  position-fixed"
     
  style={{
    width: "250px",
    height: "100vh",
    top: 0,
    left: 0,
    overflow: "hidden",
  }}>
 

<h2 className="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-3 text-gray-800">
  <i className="fas fa-user-shield text-blue-500 text-xl"></i>
  <span>Admin</span>
</h2>

        <nav className="flex flex-col h-full">

  <div className="flex flex-col gap-2 mt-4">
    <button
      onClick={() => router.push("/admindashboard/admin")}
      className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-800 hover:bg-blue-100 transition-colors font-semibold shadow-sm active:bg-blue-200"
    >
      <i className="fas fa-home w-5"></i> Dashboard
    </button>

    <button
      onClick={() => router.push("/admindashboard/users")}
      className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-800 hover:bg-blue-100 transition-colors font-semibold shadow-sm"
    >
      <i className="fas fa-plus-circle w-5"></i> Users
    </button>

    <button
      onClick={() => router.push("/admindashboard/jobs")}
      className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-800 hover:bg-blue-100 transition-colors font-semibold shadow-sm"
    >
      <i className="fas fa-briefcase w-5"></i> Jobs
    </button>

    <button
      onClick={() => router.push("/admindashboard/applications")}
      className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-800 hover:bg-blue-100 transition-colors font-semibold shadow-sm"
    >
      <i className="fas fa-file-alt w-5"></i> Applications
    </button>

    <button
      onClick={() => router.push("/admindashboard/settings")}
      className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-800 hover:bg-blue-100 transition-colors font-semibold shadow-sm"
    >
      <i className="fas fa-cog w-5"></i> Settings
    </button>
  </div>

  <div className="mt-auto px-4">
    <button
      className="flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-red-500 text-white font-semibold hover:bg-red-600 shadow-md transition-colors"
    >
      <i className="fas fa-sign-out-alt"></i> Logout
    </button>
  </div>
</nav>

      </aside>
    <main  className="flex-grow-1 p-4" style={{ marginLeft: "260px" }}>
                    <h2 className="mb-4">All Jobs</h2>

        {jobs.map((job) => (
          <div className="col-md-6 mb-3" key={job.id}>
            <div className="card p-3 shadow-sm">
              <h5 className="card-title">{job.title}</h5>
              <p><strong>Company:</strong> {job.companyName}</p>
              <p><strong>Location:</strong> {job.location}</p>
              <p><strong>Salary:</strong> {job.salary}</p>
              <p><strong>Skills:</strong> {job.skills}</p>
              <p><strong>Vacancies:</strong> {job.vacancies}</p>
              <p><strong>Experience Level:</strong> {job.experienceLevel}</p>
              <p><strong>Work Mode:</strong> {job.workMode}</p>
              <p><strong>Posted By (ID):</strong> {job.recruiter?.id}</p>
              <p><strong>Created At:</strong> {new Date(job.createdAt).toLocaleString()}</p>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}
*/
"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

const BASE_URL = "http://localhost:8080/api";

export default function JobsPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingJob, setEditingJob] = useState(null);
  const [formJob, setFormJob] = useState({
    title: "",
    companyName: "",
    location: "",
    salary: "",
    skills: "",
    vacancies: "",
    experienceLevel: "",
    workMode: "",
    description: "",
  });
  const router = useRouter();

  // Fetch jobs from backend
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await fetch(`${BASE_URL}/jobs`);
        const data = await res.json();
        setJobs(data);
      } catch (err) {
        console.error("Failed to fetch jobs:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  // CRUD API functions
  const postJob = async (job) => {
    const res = await fetch(`${BASE_URL}/jobs`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(job),
    });
    return res.json();
  };

  const updateJob = async (id, job) => {
    const res = await fetch(`${BASE_URL}/jobs/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(job),
    });
    return res.json();
  };

  const deleteJob = async (id) => {
    await fetch(`${BASE_URL}/jobs/${id}`, { method: "DELETE" });
    setJobs(jobs.filter((j) => j.id !== id));
  };

  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this job?")) {
      deleteJob(id);
    }
  };

  const handleEdit = (job) => {
    setEditingJob(job.id);
    setFormJob({ ...job });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    if (editingJob) {
      const updated = await updateJob(editingJob, formJob);
      setJobs(jobs.map((j) => (j.id === editingJob ? updated : j)));
      setEditingJob(null);
    } else {
      const newJob = await postJob(formJob);
      setJobs([...jobs, newJob]);
    }

    setFormJob({
      title: "",
      companyName: "",
      location: "",
      salary: "",
      skills: "",
      vacancies: "",
      experienceLevel: "",
      workMode: "",
      description: "",
    });
  };

  if (loading) return <p className="p-4">Loading jobs...</p>;
  if (!jobs) return <p className="p-4">No jobs found.</p>;

  return (
    <div className="flex min-h-screen bg-white">
      {/* Sidebar */}
      <aside
        className="w-64 bg-white shadow-md p-6 flex flex-col position-fixed"
        style={{ width: "250px", height: "100vh", top: 0, left: 0, overflow: "hidden" }}
      >
        <h2 className="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-3 text-gray-800">
          <i className="fas fa-user-shield text-blue-500 text-xl"></i>
          <span>Admin</span>
        </h2>

        <nav className="flex flex-col h-full">
          <div className="flex flex-col gap-2 mt-4">
            <button
              onClick={() => router.push("/admindashboard/admin")}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-800 hover:bg-blue-100 transition-colors font-semibold shadow-sm active:bg-blue-200"
            >
              <i className="fas fa-home w-5"></i> Dashboard
            </button>
            <button
              onClick={() => router.push("/admindashboard/users")}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-800 hover:bg-blue-100 transition-colors font-semibold shadow-sm"
            >
              <i className="fas fa-plus-circle w-5"></i> Users
            </button>
            <button
              onClick={() => router.push("/admindashboard/jobs")}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-800 hover:bg-blue-100 transition-colors font-semibold shadow-sm"
            >
              <i className="fas fa-briefcase w-5"></i> Jobs
            </button>
            <button
              onClick={() => router.push("/admindashboard/applications")}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-800 hover:bg-blue-100 transition-colors font-semibold shadow-sm"
            >
              <i className="fas fa-file-alt w-5"></i> Applications
            </button>
            <button
              onClick={() => router.push("/admindashboard/settings")}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-800 hover:bg-blue-100 transition-colors font-semibold shadow-sm"
            >
              <i className="fas fa-cog w-5"></i> Settings
            </button>
          </div>

          <div className="mt-auto px-4">
            <button className="flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-red-500 text-white font-semibold hover:bg-red-600 shadow-md transition-colors">
              <i className="fas fa-sign-out-alt"></i> Logout
            </button>
          </div>
        </nav>
      </aside>

    {/* Main content */}
<main className="flex-grow-1 p-4 bg-white" style={{ marginLeft: "260px" }}>
  <h2 className="mb-4">All Jobs</h2>

  {/* ADD / EDIT FORM */}
  <div className="card mb-4 p-4 shadow rounded-4 bg-white" style={{border:"none"}}>
    <h5 className="mb-3 text-primary">{editingJob ? "Edit Job" : "Add New Job"}</h5>
    <form onSubmit={handleFormSubmit} className="row g-3">
      {[
        { placeholder: "Title", key: "title" },
        { placeholder: "Company Name", key: "companyName" },
        { placeholder: "Location", key: "location" },
        { placeholder: "Salary", key: "salary" },
        { placeholder: "Skills", key: "skills" },
        { placeholder: "Vacancies", key: "vacancies" },
        { placeholder: "Experience Level", key: "experienceLevel" },
        { placeholder: "Work Mode", key: "workMode" },
      ].map((field, idx) => (
        <div className="col-md-6" key={idx}>
          <input
            className="form-control rounded-3"
            placeholder={field.placeholder}
            value={formJob[field.key]}
            onChange={(e) => setFormJob({ ...formJob, [field.key]: e.target.value })}
            required={field.key === "title" || field.key === "companyName"}
          />
        </div>
      ))}
      <div className="col-12">
        <textarea
          className="form-control rounded-3"
          placeholder="Description"
          value={formJob.description}
          onChange={(e) => setFormJob({ ...formJob, description: e.target.value })}
        />
      </div>
      <div className="col-12 mt-2 d-flex">
        <button type="submit" className="btn btn-primary me-2 shadow-sm">
          {editingJob ? "Update Job" : "Add Job"}
        </button>
        {editingJob && (
          <button
            type="button"
            className="btn btn-secondary shadow-sm"
            onClick={() => {
              setEditingJob(null);
              setFormJob({
                title: "",
                companyName: "",
                location: "",
                salary: "",
                skills: "",
                vacancies: "",
                experienceLevel: "",
                workMode: "",
                description: "",
              });
            }}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  </div>

  {/* Jobs list */}
  <div className="row g-3">
    {jobs.map((job) => (
      <div className="col-md-6" key={job.id}>
        <div className="card shadow rounded-4   p-3 bg-light" style={{border:"none"}}>
          <div className="card-header bg-primary text-white rounded-top-3">
            <h5 className="mb-0">{job.title}</h5>
          </div>
          <div className="card-body">
            <p><strong>Company:</strong> {job.companyName}</p>
            <p><strong>Location:</strong> {job.location}</p>
            <p><strong>Salary:</strong> {job.salary}</p>
            <div className="mb-2">
              <span className="badge bg-info me-1">{job.skills}</span>
              <span className="badge bg-success me-1">{job.experienceLevel}</span>
              <span className="badge bg-warning text-dark">{job.workMode}</span>
            </div>
            <p><strong>Vacancies:</strong> {job.vacancies}</p>
            <p><strong>Description:</strong> {job.description}</p>
            <p className="text-muted"><small>Posted By (ID): {job.recruiter?.id}</small></p>
            <p className="text-muted"><small>Created At: {new Date(job.createdAt).toLocaleString()}</small></p>

            <div className="mt-3 d-flex">
              <button
                className="btn btn-outline-warning btn-sm me-2"
                onClick={() => handleEdit(job)}
              >
                <i className="fas fa-edit"></i> Edit
              </button>
              <button
                className="btn btn-outline-danger btn-sm"
                onClick={() => handleDelete(job.id)}
              >
                <i className="fas fa-trash"></i> Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    ))}
  </div>
</main>

    </div>
  );
}
