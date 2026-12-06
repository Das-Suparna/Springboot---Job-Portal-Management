/*
"use client";
import { useEffect, useState } from "react";
import { api } from "../../services/api";
import { useRouter } from "next/navigation";

export default function MyJobs() {
  const [jobs, setJobs] = useState([]);
  const router = useRouter();

  useEffect(() => {
    api("/jobs", "GET").then(setJobs);
  }, []);

  return (
    <>
     <aside
        className="bg-white border-end shadow-sm p-3 flex-shrink-0"
        style={{ width: "240px" }}
      >
        <h5 className="fw-bold mb-4">💼 Recruiter</h5>

        <ul className="nav flex-column gap-2">
          <li>
            <a className="nav-link text-dark" href="/recruiter/dashboard">
              Dashboard
            </a>
          </li>
          <li>
            <a className="nav-link text-dark" href="/recruiter/post-job">
              Post Job
            </a>
          </li>
          <li>
            <a className="nav-link text-dark" href="/recruiter/jobs">
              My Jobs
            </a>
          </li>
          <li>
            <a className="nav-link text-dark" href="/recruiter/applications">
              Applications
            </a>
          </li>
        </ul>

        <hr />

        <button className="btn btn-outline-danger btn-sm w-100">
          Logout
        </button>
      </aside>
      <h3 className="fw-bold mb-4">My Jobs</h3>

      <div className="card p-3">
        {jobs.map(job => (
          <div key={job.id} className="border p-2 rounded mb-2">
            <div className="d-flex justify-content-between">
              <span>{job.title} - {job.location}</span>
              <button
                className="btn btn-sm btn-outline-secondary"
                onClick={() =>
                  router.push(`/recruiter/applications?jobId=${job.id}`)
                }
              >
                View Applications
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
*/
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import "@fortawesome/fontawesome-free/css/all.min.css";

export default function JobsPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const [editingJob, setEditingJob] = useState(null);
const [editingJobId, setEditingJobId] = useState(null);
const [editJob, setEditJob] = useState({});

const handleEdit = (job) => {
  setEditingJobId(job.id);
  setEditJob({ ...job });
};
const handleSave = async (id) => {
  try {
    const updated = await updateJob(id, editJob);
    setJobs(jobs.map((j) => (j.id === id ? updated : j)));
    setEditingJobId(null);
  } catch {
    alert("Update failed");
  }
};

const handleCancel = () => {
  setEditingJobId(null);
  setEditJob({});
};


const updateJob = async (id, job) => {
  const res = await fetch(`http://localhost:8080/api/jobs/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(job),
  });
  return res.json();
};

const deleteJob = async (id) => {
  await fetch(`http://localhost:8080/api/jobs/${id}`, {
    method: "DELETE",
  });
};


const handleDelete = async (jobId) => {
  if (!confirm("Are you sure you want to delete this job?")) return;

  try {
    await fetch(`http://localhost:8080/api/jobs/${jobId}`, {
      method: "DELETE",
    });

    // Remove deleted job from UI
    setJobs((prev) => prev.filter((job) => job.id !== jobId));
  } catch (err) {
    console.error("Delete failed:", err);
    alert("Failed to delete job");
  }
};

  // Fetch jobs from backend
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await fetch("http://localhost:8080/api/jobs"); 
        let data = await res.json();

        // 🔹 Sort jobs descending by createdAt
        data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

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
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md p-6 flex flex-col position-fixed"
        style={{ width: "250px", height: "100vh", top: 0, left: 0, overflow: "hidden" }}
      >
        <h2 className="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-3 text-gray-800">
          <i className="fas fa-tachometer-alt text-blue-500 text-xl"></i>
          <span>Recruiter</span>
        </h2>

        <nav className="flex flex-col h-full">
          {/* Menu Items */}
          <div className="flex flex-col gap-2 mt-4">
            <button onClick={() => router.push("/recruiter/dashboard")} className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-800 hover:bg-blue-100 transition-colors font-semibold shadow-sm active:bg-blue-200">
              <i className="fas fa-home w-5"></i> Overview
            </button>

            <button onClick={() => router.push("/recruiter/post-job")} className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-800 hover:bg-blue-100 transition-colors font-semibold shadow-sm">
              <i className="fas fa-plus-circle w-5"></i> Post Jobs
            </button>

            <button onClick={() => router.push("/recruiter/jobs")} className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-800 hover:bg-blue-100 transition-colors font-semibold shadow-sm">
              <i className="fas fa-briefcase w-5"></i> Jobs
            </button>

            <button onClick={() => router.push("/recruiter/applications")} className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-800 hover:bg-blue-100 transition-colors font-semibold shadow-sm">
              <i className="fas fa-file-alt w-5"></i> Applications
            </button>

            <button onClick={() => router.push("/recruiter/settings")} className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-800 hover:bg-blue-100 transition-colors font-semibold shadow-sm">
              <i className="fas fa-user w-5"></i> Profile
            </button>
          </div>

          {/* Logout Button */}
          <div className="mt-auto px-4">
            <button className="flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-red-500 text-white font-semibold hover:bg-red-600 shadow-md transition-colors" onClick={() => signOut({ callbackUrl: "/login-recruiter" })}>
              <i className="fas fa-sign-out-alt"></i> Logout
            </button>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-grow-1 p-4" style={{ marginLeft: "260px" }}>
  <div className="row">
    <div className="d-flex justify-content-between align-items-center mb-4">
       
      <span className="text-muted">
        Total Jobs: <strong>{jobs.length}</strong>
      </span>
    </div>

    {jobs.map((job) => (
      <div className="col-lg-6 mb-4" key={job.id}>
        <div className="card border-0 shadow-sm h-100 job-card">
  <div className="card-body">

    {/* TITLE */}
    {editingJobId === job.id ? (
      <input
        className="form-control mb-2"
        value={editJob.title}
        onChange={(e) => setEditJob({ ...editJob, title: e.target.value })}
      />
    ) : (
      <h5 className="fw-bold">{job.title}</h5>
    )}

    {/* COMPANY */}
    {editingJobId === job.id ? (
      <input
        className="form-control mb-2"
        value={editJob.companyName}
        onChange={(e) =>
          setEditJob({ ...editJob, companyName: e.target.value })
        }
      />
    ) : (
      <p className="text-muted">{job.companyName}</p>
    )}

    {/* LOCATION */}
    {editingJobId === job.id ? (
      <input
        className="form-control mb-2"
        value={editJob.location}
        onChange={(e) =>
          setEditJob({ ...editJob, location: e.target.value })
        }
      />
    ) : (
      <p><strong>Location:</strong> {job.location}</p>
    )}

    {/* SALARY */}
    {editingJobId === job.id ? (
      <input
        className="form-control mb-2"
        value={editJob.salary}
        onChange={(e) =>
          setEditJob({ ...editJob, salary: e.target.value })
        }
      />
    ) : (
      <p><strong>Salary:</strong> {job.salary}</p>
    )}

    {/* DESCRIPTION */}
    {editingJobId === job.id ? (
      <textarea
        className="form-control mb-2"
        rows={3}
        value={editJob.description}
        onChange={(e) =>
          setEditJob({ ...editJob, description: e.target.value })
        }
      />
    ) : (
      <p className="text-muted small">{job.description}</p>
    )}

    <hr />

    {/* ACTION BUTTONS */}
    <div className="d-flex justify-content-between align-items-center">
      <small className="text-muted">
        {new Date(job.createdAt).toLocaleString()}
      </small>

      {editingJobId === job.id ? (
        <div className="d-flex gap-2">
          <button
            className="btn btn-success btn-sm"
            onClick={() => handleSave(job.id)}
          >
            <i className="fas fa-check"></i> Save
          </button>
          <button
            className="btn btn-secondary btn-sm"
            onClick={handleCancel}
          >
            Cancel
          </button>
        </div>
      ) : (
        <div className="d-flex gap-2">
          <button
            className="btn btn-outline-warning btn-sm"
            onClick={() => handleEdit(job)}
          >
            <i className="fas fa-edit"></i>
          </button>
          <button
            className="btn btn-outline-danger btn-sm"
            onClick={() => handleDelete(job.id)}
          >
            <i className="fas fa-trash"></i>
          </button>
        </div>
      )}
    </div>
  </div>
</div>

      </div>
    ))}
  </div>

  {/* Card Hover Effect */}
  <style jsx>{`
    .job-card {
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    .job-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 10px 20px rgba(0, 0, 0, 0.12);
    }
  `}</style>
</main>

    </div>
  );
}
