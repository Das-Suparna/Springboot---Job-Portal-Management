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
      .then(setApplications)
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
  <i className="fas fa-user-shield text-blue-500 text-xl"></i>
  <span>Admin</span>
</h2>

        <nav className="flex flex-col h-full">
  {/* Menu Items */}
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

  {/* Logout Button */}
  <div className="mt-auto px-4">
    <button
      className="flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-red-500 text-white font-semibold hover:bg-red-600 shadow-md transition-colors"
    >
      <i className="fas fa-sign-out-alt"></i> Logout
    </button>
  </div>
</nav>

      </aside>
   <main className="flex-fill p-4" style={{ marginLeft: "260px" }}>
  {/* Header */}
  <div className="d-flex justify-content-between align-items-center mb-4">
    <h2 className="fw-bold">📄 Applications</h2>
    <span className="text-muted small">
      Total: {applications.length}
    </span>
  </div>

  {applications.length === 0 ? (
    <div className="alert alert-info">
      No applications found.
    </div>
  ) : (
    <div className="row g-4">
      {applications.map((app) => (
        <div key={app.id} className="col-12 col-lg-6">
          <div className="card border-0 shadow-sm h-100 application-card">
            <div className="card-body d-flex flex-column">

              {/* HEADER */}
              <div className="d-flex justify-content-between align-items-center mb-2">
                <h5 className="fw-semibold mb-0">
                  Application #{app.id}
                </h5>

                <span
                  className={`badge ${
                    app.status === "APPROVED"
                      ? "bg-success"
                      : app.status === "REJECTED"
                      ? "bg-danger"
                      : "bg-warning text-dark"
                  }`}
                >
                  {app.status}
                </span>
              </div>

              {/* DETAILS */}
              <div className="text-muted small mb-2">
                <div>
                  <strong>Job ID:</strong> {app.jobId}
                </div>
                <div>
                  <strong>Applied On:</strong>{" "}
                  {new Date(app.appliedAt).toLocaleDateString()}
                </div>
              </div>

              {/* COVER LETTER */}
              <div className="mb-3">
                <strong>Cover Letter:</strong>
                <p className="mb-0 text-secondary">
                  {app.coverLetter || "Not provided"}
                </p>
              </div>

              {/* ACTIONS */}
              {app.resumeUrl && (
                <div className="mt-auto d-flex gap-2">
                  <button
                    className="btn btn-outline-primary btn-sm w-100"
                    data-bs-toggle="modal"
                    data-bs-target={`#resumeModal-${app.id}`}
                  >
                     View Resume
                  </button>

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

          {/* RESUME MODAL */}
          {app.resumeUrl && (
            <div
              className="modal fade"
              id={`resumeModal-${app.id}`}
              tabIndex="-1"
            >
              <div className="modal-dialog modal-xl modal-dialog-centered">
                <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title">
                      Resume – Application #{app.id}
                    </h5>
                    <button
                      type="button"
                      className="btn-close"
                      data-bs-dismiss="modal"
                    ></button>
                  </div>

                  <div className="modal-body p-0">
                    <iframe
                      src={app.resumeUrl}
                      className="w-100"
                      style={{ height: "80vh", border: "none" }}
                      title={`Resume-${app.id}`}
                    ></iframe>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  )}

  {/* Hover Effect */}
  <style jsx>{`
    .application-card {
      transition: all 0.25s ease;
    }
    .application-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
    }
  `}</style>
</main>
    </div>
  );
}
