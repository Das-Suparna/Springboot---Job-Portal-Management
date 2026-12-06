"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import "@fortawesome/fontawesome-free/css/all.min.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
export default function ApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const router = useRouter();

useEffect(() => {
  fetch("http://localhost:8080/api/applications")
    .then((res) => res.json())
    .then((data) => {
       const sorted = data.sort(
        (a, b) => new Date(b.appliedAt) - new Date(a.appliedAt)
      );
      setApplications(sorted);
    })
    .catch((err) => console.error(err));
}, []);

  return (
     <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md p-6 flex flex-col  position-fixed"
     
  style={{
    width: "250px",
    height: "100vh",
    top: 0,
    left: 0,
    overflow: "hidden",
  }}>
<h2 className="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-3 text-gray-800">
  <i className="fas fa-tachometer-alt text-blue-500 text-xl"></i>
  <span>Recruiter</span>
</h2>
        <nav className="flex flex-col h-full">
   <div className="flex flex-col gap-2 mt-4">
    <button
      onClick={() => router.push("/recruiter/dashboard")}
      className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-800 hover:bg-blue-100 transition-colors font-semibold shadow-sm active:bg-blue-200"
    >
      <i className="fas fa-home w-5"></i> Overview
    </button>

    <button
      onClick={() => router.push("/recruiter/post-job")}
      className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-800 hover:bg-blue-100 transition-colors font-semibold shadow-sm"
    >
      <i className="fas fa-plus-circle w-5"></i> Post Jobs
    </button>

    <button
      onClick={() => router.push("/recruiter/jobs")}
      className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-800 hover:bg-blue-100 transition-colors font-semibold shadow-sm"
    >
      <i className="fas fa-briefcase w-5"></i> Jobs
    </button>

    <button
      onClick={() => router.push("/recruiter/applications")}
      className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-800 hover:bg-blue-100 transition-colors font-semibold shadow-sm"
    >
      <i className="fas fa-file-alt w-5"></i> Applications
    </button>

    <button
      onClick={() => router.push("/recruiter/settings")}
      className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-800 hover:bg-blue-100 transition-colors font-semibold shadow-sm"
    >
      <i className="fas fa-user w-5"></i> Profile
    </button>
  </div>

  {/* Logout Button */}
  <div className="mt-auto px-4">
    <button
      className="flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-red-500 text-white font-semibold hover:bg-red-600 shadow-md transition-colors"
    onClick={() => signOut({ callbackUrl: "/login-recruiter" })}>
      <i className="fas fa-sign-out-alt"></i> Logout
    </button>
  </div>
</nav>

      </aside>
<main className="container-fluid py-4" style={{ marginLeft: "260px" }}>
  <div className="d-flex justify-content-between align-items-center mb-4">
    <h2 className="fw-bold">
      <i className="fas fa-file-alt text-primary me-2"></i>
      Applications
    </h2>
    <span className="badge bg-secondary fs-6">
      Total: {applications.length}
    </span>
  </div>

  {applications.length === 0 ? (
    <div className="alert alert-info text-center">
      No applications found.
    </div>
  ) : (
    <div className="row g-4">
      {applications.map((app) => (
        <div key={app.id} className="col-12 col-lg-6">
          <div className="card shadow-sm border-0 h-100 application-card">

            {/* Card Header */}
            <div className="card-header bg-white d-flex justify-content-between align-items-center">
              <h5 className="mb-0 fw-semibold">
                Application #{app.id}
              </h5>
              <span
                className={`badge ${
                  app.status === "PENDING"
                    ? "bg-warning text-dark"
                    : app.status === "ACCEPTED"
                    ? "bg-success"
                    : "bg-danger"
                }`}
              >
                {app.status}
              </span>
            </div>

            {/* Card Body */}
            <div className="card-body">
              <div className="row mb-2">
                <div className="col-6">
                  <p className="mb-1">
                    <strong>Candidate ID:</strong> {app.candidateId}
                  </p>
                </div>
                <div className="col-6">
                  <p className="mb-1">
                    <strong>Job ID:</strong> {app.jobId}
                  </p>
                </div>
              </div>

              <p className="mb-2">
                <strong>Applied At:</strong>{" "}
                {new Date(app.appliedAt).toLocaleString()}
              </p>

              <p className="mb-2">
                <strong>Cover Letter:</strong>{" "}
                <span className="text-muted">
                  {app.coverLetter || "Not provided"}
                </span>
              </p>

              {/* Resume Preview */}
              {app.resumeUrl && (
                <div className="mt-auto d-flex gap-2">
                  <a
      href={app.resumeUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="btn btn-outline-primary btn-sm w-100"
    >
      <i className="fas fa-eye me-1"></i>
      View Resume
    </a>

                  <a
                    href={app.resumeUrl}
                    download
                    className="btn btn-outline-secondary btn-sm w-100"
                  >
                     Download
                  </a>
                </div>
              )}
            </div>

            
             

          </div>
        </div>
      ))}
    </div>
  )}
</main>
   </div>
  );
}
