"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
 import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import "@fortawesome/fontawesome-free/css/all.min.css";

export default function ApplicationsPage() {
  const router = useRouter();
  const { data: session, status } = useSession();

  const [profile, setProfile] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status !== "authenticated") return;

    const fetchData = async () => {
      try {
        const usersRes = await fetch(
          "http://localhost:8080/api/auth/users",
          {
            headers: {
              Authorization: `Bearer ${session.accessToken}`,
            },
          }
        );

        if (!usersRes.ok) throw new Error("Users fetch failed");

        const users = await usersRes.json();

        const user = users.find(
          (u) => u.email === session.user.email
        );

        if (!user) throw new Error("User not found");

        setProfile(user);

         const appsRes = await fetch(
          "http://localhost:8080/api/applications",
          {
            headers: {
              Authorization: `Bearer ${session.accessToken}`,
            },
          }
        );

        if (!appsRes.ok) throw new Error("Applications fetch failed");

        const allApplications = await appsRes.json();

         const filtered = allApplications.filter(
          (app) => app.candidateId === user.id
        );

        setApplications(filtered);
      } catch (err) {
        console.error(err);
        signOut({ callbackUrl: "/login" });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [status, session]);

  if (status === "loading" || loading) {
    return <p className="p-4">Loading...</p>;
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
<aside
  className="bg-white shadow-sm p-4 position-fixed"
  style={{
    width: "250px",
    height: "100vh",
    top: 0,
    left: 0,
    overflow: "hidden",
  }}
>
  <h4 className="fw-bold mb-4 p-2 flex items-center gap-2">
    <i className="fw-bold fas fa-tachometer-alt"></i>  Dashboard
  </h4>

  <div className="list-group list-group-flush">
    <button
      className=" flex items-center gap-3 px-4 py-3 rounded-lg text-gray-800 hover:bg-blue-100 transition-colors font-semibold shadow-sm list-group-item text-black list-group-item-action py-3 mb-3 flex items-center gap-2"
      onClick={() => router.push("/user/dashboard")}
    >
      <i className="fw-bold fas fa-home"></i> &nbsp; Overview
    </button>

    <button
      className=" flex items-center gap-3 px-4 py-3 rounded-lg text-gray-800 hover:bg-blue-100 transition-colors font-semibold shadow-sm list-group-item list-group-item-action text-black py-3 mb-3 flex items-center gap-2"
      onClick={() => router.push("/user/jobs")}
    >
      <i className="fw-bold fas fa-briefcase"></i> &nbsp; Jobs
    </button>

    <button
      className=" flex items-center gap-3 px-4 py-3 rounded-lg text-gray-800 hover:bg-blue-100 transition-colors font-semibold shadow-sm list-group-item list-group-item-action  active fw-bold  py-3 mb-3 flex items-center gap-2"
      onClick={() => router.push("/user/my-applications")}
    >
      <i className="fw-bold fas fa-file-alt"></i> &nbsp; My Applications
    </button>

    <button
      className=" flex items-center gap-3 px-4 py-3 rounded-lg text-gray-800 hover:bg-blue-100 transition-colors font-semibold shadow-sm list-group-item list-group-item-action text-black py-3 mb-3 flex items-center gap-2"
      onClick={() => router.push("/user/settings")}
    >
      <i className="fw-bold fas fa-user"></i> &nbsp; Profile
    </button>
  </div>

  <button
    className="btn btn-danger w-100 py-3 fw-bold mt-4  "
    onClick={() => signOut({ callbackUrl: "/login" })}
  >
    <i className="fw-bold fas fa-sign-out-alt"></i> Logout
  </button>
</aside>

      {/* MAIN */}
     <main className="flex-fill p-4" style={{ marginLeft: "260px" }}>
  <div className="d-flex justify-content-between align-items-center mb-4">
    <h2 className="fw-bold">My Applications</h2>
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
          <div className="card shadow-sm h-100">
            <div className="card-body">

              {/* HEADER */}
              <div className="d-flex justify-content-between mb-3">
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
              <p className="mb-1">
                <strong>Job ID:</strong> {app.jobId}
              </p>

              <p className="mb-1">
                <strong>Applied On:</strong>{" "}
                {new Date(app.appliedAt).toLocaleDateString()}
              </p>

              <p className="mb-3">
                <strong>Cover Letter:</strong>{" "}
                {app.coverLetter || "Not provided"}
              </p>

              {/* ACTIONS */}
              {app.resumeUrl && (
                <div className="d-flex gap-2">
                  <a
                    href={app.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-primary btn-sm"
                  >
                    View Resume
                  </a>

                  <a
                    href={app.resumeUrl}
                    download
                    className="btn btn-outline-secondary btn-sm"
                  >
                    Download PDF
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
