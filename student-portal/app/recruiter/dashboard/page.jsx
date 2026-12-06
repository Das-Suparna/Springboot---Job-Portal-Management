/*
"use client";
import { useEffect, useState } from "react";
import { api } from "../../services/api";
 import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import "@fortawesome/fontawesome-free/css/all.min.css";

import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import { useSession } from "next-auth/react";

export default function RecruiterDashboard() {
  const { data: session, status } = useSession();

  const [profile, setProfile] = useState({});
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const router = useRouter();

  

   const [loading, setLoading] = useState(true);

useEffect(() => {
  if (status !== "authenticated") return;

  const fetchProfile = async () => {
    try {
      const res = await fetch(
        "http://localhost:8080/api/auth/users",
        {
          headers: {
            Authorization: `Bearer ${session.accessToken}`,
          },
        }
      );

      if (!res.ok) {
        throw new Error("Failed to fetch users");
      }

      const users = await res.json(); // <-- ARRAY

      // FILTER BY EMAIL (frontend fix)
      const user = users.find(
        (u) => u.email === session.user.email
      );

      if (!user) {
        throw new Error("User not found");
      }

      setProfile(user);
    } catch (err) {
      console.error(err);
      signOut({ callbackUrl: "/login" });
    } finally {
      setLoading(false);
    }
  };

  fetchProfile();
}, [status, session]);





  useEffect(() => {
    api("/auth/users", "GET").then(setProfile);
    api("/jobs", "GET").then(setJobs);
  }, []);

  const fetchApplications = (jobId) => {
    api(`/api/applications/job/${jobId}`, "GET").then(setApplications);
  };

  const handleJobAction = (appId, action) => {
    api(`/api/applications/${appId}/${action}`, "PUT")
      .then(() => alert(`${action} successful`))
      .catch(() => alert(`${action} failed`));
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

   <div className="mt-auto px-4">
    <button
      className="flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-red-500 text-white font-semibold hover:bg-red-600 shadow-md transition-colors"
    >
      <i className="fas fa-sign-out-alt"></i> Logout
    </button>
  </div>
</nav>

      </aside>

       <main className="flex-grow-1 p-4" style={{ marginLeft: "260px" }}>
        <h2 className="mb-4">Welcome, {profile?.name || "Recruiter"}</h2>

         <div className="card mb-4 shadow-sm">
          <div className="card-body">
            <h5 className="card-title">Profile Summary</h5>
            <p><strong>Name:</strong> {profile?.name}</p>
            <p><strong>Email:</strong> {profile?.email}</p>
            <p><strong>Role:</strong> {profile?.role}</p>
            <p><strong>Company:</strong> {profile?.company || "Not set"}</p>
            <button className="btn btn-outline-primary btn-sm">Edit Profile</button>
          </div>
        </div>

         <div className="card mb-4 shadow-sm">
          <div className="card-body">
            <h5 className="card-title">Post a Job</h5>
            <form className="row g-2" onSubmit={(e) => e.preventDefault()}>
              <div className="col-md-6">
                <input type="text" className="form-control" placeholder="Job Title" />
              </div>
              <div className="col-md-6">
                <input type="text" className="form-control" placeholder="Location" />
              </div>
              <div className="col-12">
                <textarea className="form-control" placeholder="Job Description"></textarea>
              </div>
              <div className="col-md-6">
                <input type="text" className="form-control" placeholder="Skills (comma separated)" />
              </div>
              <div className="col-md-6">
                <input type="text" className="form-control" placeholder="Salary" />
              </div>
              <div className="col-12">
                <button className="btn btn-primary mt-2">Post Job</button>
              </div>
            </form>
          </div>
        </div>

         <div className="card mb-4 shadow-sm">
          <div className="card-body">
            <h5 className="card-title">My Job Posts</h5>
            {jobs.length === 0 && <p>No jobs posted yet</p>}
            <ul className="list-group list-group-flush">
              {jobs.map((job) => (
                <li key={job.id} className="list-group-item d-flex justify-content-between align-items-center">
                  <div>
                    <strong>{job.title}</strong> - {job.location}
                  </div>
                  <button className="btn btn-outline-secondary btn-sm" onClick={() => fetchApplications(job.id)}>
                    View Applications
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

         {applications.length > 0 && (
          <div className="card mb-4 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Applications</h5>
              <ul className="list-group list-group-flush">
                {applications.map((app) => (
                  <li key={app.id} className="list-group-item d-flex justify-content-between align-items-center">
                    <div>
                      {app.candidate?.name} ({app.candidate?.email}) applied for <strong>{app.job?.title}</strong>
                      <br />
                      Status: <span className="fw-bold">{app.status}</span>
                    </div>
                    <div className="btn-group">
                      <button className="btn btn-success btn-sm" onClick={() => handleJobAction(app.id, "shortlist")}>
                        Shortlist
                      </button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleJobAction(app.id, "reject")}>
                        Reject
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

         <div className="card shadow ">
          <div className="card-body">
            <h5 className="card-title">Account Settings</h5>
            <div className="d-flex gap-2 flex-wrap">
              <button className="btn btn-outline-secondary">Change Password</button>
              <button className="btn btn-outline-secondary">Update Profile</button>
              <button className="btn btn-danger">Logout</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
*/



"use client";
import { useEffect, useState } from "react";
import { api } from "../../services/api";
 import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import "@fortawesome/fontawesome-free/css/all.min.css";

import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import { useSession } from "next-auth/react";

export default function RecruiterDashboard() {
  const { data: session, status } = useSession();

  const [profile, setProfile] = useState({});
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const router = useRouter();

  

   const [loading, setLoading] = useState(true);

useEffect(() => {
  if (status !== "authenticated") return;

  const fetchProfile = async () => {
    try {
      const res = await fetch(
        "http://localhost:8080/api/auth/users",
        {
          headers: {
            Authorization: `Bearer ${session.accessToken}`,
          },
        }
      );

      if (!res.ok) {
        throw new Error("Failed to fetch users");
      }

      const users = await res.json(); // <-- ARRAY

      // FILTER BY EMAIL (frontend fix)
      const user = users.find(
        (u) => u.email === session.user.email
      );

      if (!user) {
        throw new Error("User not found");
      }

      setProfile(user);
    } catch (err) {
      console.error(err);
      signOut({ callbackUrl: "/login" });
    } finally {
      setLoading(false);
    }
  };

  fetchProfile();
}, [status, session]);





  useEffect(() => {
    api("/auth/users", "GET").then(setProfile);
    api("/jobs", "GET").then(setJobs);
  }, []);

  const fetchApplications = (jobId) => {
    api(`/api/applications/job/${jobId}`, "GET").then(setApplications);
  };

  const handleJobAction = (appId, action) => {
    api(`/api/applications/${appId}/${action}`, "PUT")
      .then(() => alert(`${action} successful`))
      .catch(() => alert(`${action} failed`));
  };

  return (
    
      <div className="flex min-h-screen bg-white">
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
    onClick={() => signOut({ callbackUrl: "/login-recruiter" })} >
      <i className="fas fa-sign-out-alt"></i> Logout
    </button>
  </div>
</nav>

      </aside>

    <main className="flex-grow-1 p-5" style={{ marginLeft: "260px" }}>
  <div className="container-fluid">
    <h1 className="mb-3 fw-bold text-dark">
      Recruiter Dashboard
    </h1>

    <br />

    <div className="row g-4">
  {/* Post Jobs */}
  <div className="col-md-6">
    <div className="card shadow  h-100 border-0 text-center">
      <div className="card-body p-4">
        <i
          className="fas fa-briefcase text-primary mb-3"
          style={{ fontSize: "60px" }}
        ></i>
        <h5 className="card-title fw-bold">Post Jobs</h5>
        <p className="card-text text-muted">
          Publish job openings and attract qualified candidates effortlessly.
        </p>
      </div>
    </div>
  </div>

  {/* Candidate Discovery */}
  <div className="col-md-6">
    <div className="card shadow  h-100 border-0 text-center">
      <div className="card-body p-4">
        <i
          className="fas fa-users text-success mb-3"
          style={{ fontSize: "60px" }}
        ></i>
        <h5 className="card-title fw-bold">Candidate Discovery</h5>
        <p className="card-text text-muted">
          Explore a growing pool of skilled professionals across industries.
        </p>
      </div>
    </div>
  </div>

  {/* Job Analytics */}
  <div className="col-md-6">
    <div className="card shadow  h-100 border-0 text-center">
      <div className="card-body p-4">
        <i
          className="fas fa-chart-line text-danger mb-3"
          style={{ fontSize: "60px" }}
        ></i>
        <h5 className="card-title fw-bold">Job Analytics</h5>
        <p className="card-text text-muted">
          Track job performance and optimize recruitment decisions.
        </p>
      </div>
    </div>
  </div>

  {/* Recruiter Support */}
  <div className="col-md-6">
    <div className="card shadow  h-100 border-0 text-center">
      <div className="card-body p-4">
        <i
          className="fas fa-headset text-secondary mb-3"
          style={{ fontSize: "60px" }}
        ></i>
        <h5 className="card-title fw-bold">Recruiter Support</h5>
        <p className="card-text text-muted">
          Get assistance, guidance, and best practices anytime you need.
        </p>
      </div>
    </div>
  </div>
</div>


   
  </div>
</main>

    </div>
  );
}








































