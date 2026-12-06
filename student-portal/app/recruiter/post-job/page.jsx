/*

"use client";
import { useState } from "react";
import { api } from "../../services/api";

export default function PostJob() {
  const [job, setJob] = useState({ title: "", description: "", location: "" });

  return (
    <div>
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
      <h2>Post Job</h2>
      <input placeholder="Title" onChange={e => setJob({ ...job, title: e.target.value })} />
      <input placeholder="Location" onChange={e => setJob({ ...job, location: e.target.value })} />
      <textarea placeholder="Description" onChange={e => setJob({ ...job, description: e.target.value })} />
      <button onClick={() => api("/jobs", "POST", job)}>Post</button>
    </div>
  );
}
*/
"use client";

import { useState } from "react";
import { postJob } from "../../services/api";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useSession } from "next-auth/react";

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import "@fortawesome/fontawesome-free/css/all.min.css";

export default function PostJob() {
  const [job, setJob] = useState({
    title: "",
    description: "",
    companyName: "",
    location: "",
    salary: "",
    skills: "",
    vacancies: 1,
    experienceLevel: "FRESHER",
  workMode: "WFH"
  });

  
  const [loading, setLoading] = useState(false);
  const router = useRouter();
const [recruiterId, setRecruiterId] = useState(null);

 // const recruiterId = 1; // or get from localStorage if logged in
const { data: session } = useSession();

useEffect(() => {
  if (!session?.accessToken) return;

  const fetchProfile = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/auth/users", {
        headers: {
          Authorization: `Bearer ${session.accessToken}`,
        },
      });

      if (!res.ok) throw new Error("Failed to fetch users");

      const users = await res.json();

      // match by email
      const user = users.find(
        (u) => u.email === session.user.email
      );

      if (user) {
        setRecruiterId(user.id);  
      }
    } catch (err) {
      console.error("Profile fetch error:", err);
    }
  };

  fetchProfile();
}, [session]);

const submitJob = async () => {
  setLoading(true);
  try {
    await postJob({
      ...job,
      postedBy: {
    id: recruiterId
  } 
      
    });
    alert("Job posted successfully!");

     router.refresh();
  } catch (err) {
    console.error(err);
    alert("Failed to post job. Check backend logs.");
  } finally {
    setLoading(false);
  }
};

  const handleChange = (field) => (e) => {
    setJob({ ...job, [field]: e.target.value });
  };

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
  <i className="fas fa-tachometer-alt text-blue-500 text-xl"></i>
  <span>Recruiter</span>
</h2>
        <nav className="flex flex-col h-full">
  {/* Menu Items */}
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
      onClick={() => signOut({ callbackUrl: "/login-recruiter" })}
    >
      <i className="fas fa-sign-out-alt"></i> Logout
    </button>
  </div>
</nav>

      </aside>

      {/* Main Content */}
      <main className="flex-grow-1 p-4" style={{ marginLeft: "260px" }}>
  <div className="container-fluid">

    {/* Header */}
    <div className="d-flex justify-content-between align-items-center mb-4">
      <h2 className="fw-bold">
        <i className="fas fa-briefcase me-2 text-primary"></i>
        Post a Job
      </h2>
    </div>

    {/* Card */}
    <div className="card shadow-sm border-0 rounded-4">
      <div className="card-body p-4">

        {/* Basic Info */}
        <h6 className="text-muted mb-3">Job Details</h6>

        <div className="row">
          {["title", "company Name", "location", "salary", "skills"].map((f) => (
            <div className="col-md-6 mb-3" key={f}>
              <label className="form-label fw-semibold">
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </label>
              <input
                className="form-control rounded-3"
                value={job[f]}
                onChange={handleChange(f)}
                placeholder={`Enter ${f}`}
              />
            </div>
          ))}
        </div>

        {/* Dropdowns */}
        <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label fw-semibold">Experience Level</label>
            <select
              className="form-select rounded-3"
              value={job.experienceLevel}
              onChange={handleChange("experienceLevel")}
            >
              <option value="FRESHER">Fresher</option>
              <option value="JUNIOR">Junior</option>
              <option value="MID">Mid</option>
              <option value="SENIOR">Senior</option>
            </select>
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label fw-semibold">Work Mode</label>
            <select
              className="form-select rounded-3"
              value={job.workMode}
              onChange={handleChange("workMode")}
            >
              <option value="WFH">Work From Home</option>
              <option value="REMOTE">Remote</option>
              <option value="HYBRID">Hybrid</option>
              <option value="ONSITE">Onsite</option>
            </select>
          </div>
        </div>

        {/* Vacancies */}
        <div className="mb-3">
          <label className="form-label fw-semibold">Vacancies</label>
          <input
            type="number"
            className="form-control rounded-3"
            value={job.vacancies}
            onChange={handleChange("vacancies")}
            min="1"
          />
        </div>

        {/* Description */}
        <div className="mb-4">
          <label className="form-label fw-semibold">Job Description</label>
          <textarea
            className="form-control rounded-3"
            rows="4"
            value={job.description}
            onChange={handleChange("description")}
            placeholder="Describe the role, responsibilities, and requirements..."
          />
        </div>

        {/* Submit Button */}
        <button
          className="btn btn-primary btn-lg w-100 rounded-3 shadow-sm"
          onClick={submitJob}
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="spinner-border spinner-border-sm me-2"></span>
              Posting...
            </>
          ) : (
            <>
              <i className="fas fa-paper-plane me-2"></i>
              Post Job
            </>
          )}
        </button>

      </div>
    </div>
  </div>
</main>

    </div>
  );
}
