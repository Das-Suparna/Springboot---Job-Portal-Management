"use client";
import { useEffect, useState } from "react";
import { api } from "../../services/api";

export default function RecruiterDashboard() {
  const [profile, setProfile] = useState({});

  useEffect(() => {
    api("/auth/users", "GET").then(setProfile);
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
      <h3 className="fw-bold mb-4">Overview</h3>

      <div className="card p-3">
        <h5>Profile Summary</h5>
        <p><strong>Name:</strong> {profile.name}</p>
        <p><strong>Email:</strong> {profile.email}</p>
        <p><strong>Company:</strong> {profile.company || "Not set"}</p>
      </div>
    </>
  );
}
