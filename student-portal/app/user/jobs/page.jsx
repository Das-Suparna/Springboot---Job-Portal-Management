/*

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const BASE_URL = "http://localhost:8080/api";

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const router = useRouter();

  useEffect(() => {
    fetch(`${BASE_URL}/jobs`)
      .then(res => res.json())
      .then(data => setJobs(data))
      .catch(err => console.error(err));
  }, []);

  return (
     <div className="flex min-h-screen bg-gray-100">
       <aside className="w-64 bg-white shadow-md p-6 flex flex-col">
        <h2 className="text-2xl font-bold mb-6">Dashboard</h2>
        <nav className="flex flex-col gap-3">
          <button onClick={() => router.push("/user/dashboard")} className="text-left px-3 py-2 rounded hover:bg-blue-100">Overview</button>
          <button onClick={() => router.push("/user/jobs")} className="text-left px-3 py-2 rounded hover:bg-blue-100">Jobs</button>
          <button onClick={() => router.push("/user/my-applications")} className="text-left px-3 py-2 rounded hover:bg-blue-100">My Applications</button>
          <button onClick={() => router.push("/user/settings")} className="text-left px-3 py-2 rounded hover:bg-blue-100">Settings</button>

        </nav>
        <div className="mt-auto">
          <button className="text-left px-3 py-2 w-full rounded bg-red-500 text-white hover:bg-red-600">Logout</button>
        </div>
      </aside>

       <main className="flex-1 p-6 space-y-6 bg-white">
      <h1 className="text-2xl font-bold mb-4">Job Openings</h1>
      {jobs.map(job => (
        <div key={job.id} className="border p-4 mb-2 rounded">
          <h2 className="text-xl font-semibold">{job.title}</h2>
          <p>{job.description}</p>
          <p className="text-sm text-gray-500">{job.company_name} - {job.location}</p>
          <Link href={`/user/jobs/${job.id}`} className="text-blue-500 mt-2 inline-block">
            Apply Now
          </Link>
        </div>
      ))}
    </main>
     </div>
  );
}
*/

/*
"use client";

import { useEffect, useState } from "react";
import { api } from "../../services/api";
import Link from "next/link";

 import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
export default function JobsPage() {
  const [jobs, setJobs] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [filters, setFilters] = useState({
    title: "",
    location: "",
    workMode: "",
    experienceLevel: "",
    minSalary: "",
    maxSalary: ""
  });

  useEffect(() => {
    api("/jobs", "GET").then((data) => {
      setJobs(data);
      setFiltered(data);
    });
  }, []);

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const applyFilters = () => {
    let result = [...jobs];

    if (filters.title)
      result = result.filter(j =>
        j.title?.toLowerCase().includes(filters.title.toLowerCase())
      );

    if (filters.location)
      result = result.filter(j =>
        j.location?.toLowerCase().includes(filters.location.toLowerCase())
      );

    if (filters.workMode)
      result = result.filter(j => j.workMode === filters.workMode);

    if (filters.experienceLevel)
      result = result.filter(j => j.experienceLevel === filters.experienceLevel);

    if (filters.minSalary)
      result = result.filter(j =>
        parseInt(j.salary) >= parseInt(filters.minSalary)
      );

    if (filters.maxSalary)
      result = result.filter(j =>
        parseInt(j.salary) <= parseInt(filters.maxSalary)
      );

    setFiltered(result);
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
       <aside className="w-64 bg-white shadow-md p-6 flex flex-col">
        <h2 className="text-2xl font-bold mb-6">Dashboard</h2>
        <nav className="flex flex-col gap-3">
          <button onClick={() => router.push("/user/dashboard")} className="text-left px-3 py-2 rounded hover:bg-blue-100">Overview</button>
          <button onClick={() => router.push("/user/jobs")} className="text-left px-3 py-2 rounded hover:bg-blue-100">Jobs</button>
          <button onClick={() => router.push("/user/my-applications")} className="text-left px-3 py-2 rounded hover:bg-blue-100">My Applications</button>
          <button onClick={() => router.push("/user/settings")} className="text-left px-3 py-2 rounded hover:bg-blue-100">Settings</button>

        </nav>
        <div className="mt-auto">
          <button className="text-left px-3 py-2 w-full rounded bg-red-500 text-white hover:bg-red-600">Logout</button>
        </div>
      </aside>

       <main className="flex-1 p-6 space-y-6">
      <h2 className="mb-4">Search Jobs</h2>

       <div className="card p-3 mb-4">
        <div className="row g-3">
          <div className="col-md-3">
            <input
              name="title"
              className="form-control"
              placeholder="Job title"
              onChange={handleChange}
            />
          </div>

          <div className="col-md-3">
            <input
              name="location"
              className="form-control"
              placeholder="Location"
              onChange={handleChange}
            />
          </div>

          <div className="col-md-2">
            <select name="workMode" className="form-select" onChange={handleChange}>
              <option value="">Work Mode</option>
              <option value="WFH">WFH</option>
              <option value="REMOTE">Remote</option>
              <option value="HYBRID">Hybrid</option>
              <option value="ONSITE">Onsite</option>
            </select>
          </div>

          <div className="col-md-2">
            <select name="experienceLevel" className="form-select" onChange={handleChange}>
              <option value="">Experience</option>
              <option value="FRESHER">Fresher</option>
              <option value="JUNIOR">Junior</option>
              <option value="MID">Mid</option>
              <option value="SENIOR">Senior</option>
            </select>
          </div>

          <div className="col-md-1">
            <input
              name="minSalary"
              className="form-control"
              placeholder="Min"
              onChange={handleChange}
            />
          </div>

          <div className="col-md-1">
            <input
              name="maxSalary"
              className="form-control"
              placeholder="Max"
              onChange={handleChange}
            />
          </div>
        </div>

        <button className="btn btn-primary mt-3" onClick={applyFilters}>
          Apply Filters
        </button>
      </div>

 
 
      {filtered.length === 0 && <p>No jobs found</p>}

      {filtered.map(job => (
        <div key={job.id} className="card mb-3 p-3 flex">
          <h5>{job.title}</h5>
          <p className="mb-1">{job.companyName} — {job.location}</p>
          <span className="btn btn-outline-warning me-2">{job.workMode}</span>
          <span className="btn btn-outline-info me-2">{job.experienceLevel}</span>
          <span className="btn btn-outline-success">{job.salary}</span>
           <Link href={`/user/jobs/${job.id}`} className="text-blue-500 mt-2 inline-block">
            Apply Now
          </Link>
        </div>
      ))}
      </main>
    </div>
  );
}

*/

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "../../services/api";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import "@fortawesome/fontawesome-free/css/all.min.css";

export default function JobsPage() {
  const router = useRouter();

  const [jobs, setJobs] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [filters, setFilters] = useState({
    title: "",
    location: "",
    workMode: "",
    experienceLevel: "",
    minSalary: "",
    maxSalary: "",
      postedWithin: "" 
  });

  useEffect(() => {
    api("/jobs", "GET").then((data) => {
      setJobs(data);
      setFiltered(data);
    });
  }, []);

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const applyFilters = () => {
    let result = [...jobs];

    if (filters.title)
      result = result.filter(j =>
        j.title?.toLowerCase().includes(filters.title.toLowerCase())
      );

    if (filters.location)
      result = result.filter(j =>
        j.location?.toLowerCase().includes(filters.location.toLowerCase())
      );

    if (filters.workMode)
      result = result.filter(j => j.workMode === filters.workMode);

    if (filters.experienceLevel)
      result = result.filter(j => j.experienceLevel === filters.experienceLevel);

    if (filters.minSalary)
      result = result.filter(j =>
        parseInt(j.salary) >= parseInt(filters.minSalary)
      );

    if (filters.maxSalary)
      result = result.filter(j =>
        parseInt(j.salary) <= parseInt(filters.maxSalary)
      );

const startOfDay = (date) => {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
};

// POSTED WITHIN FILTER (FINAL FIX)
if (filters.postedWithin !== "") {
  const today = startOfDay(new Date());

  result = result.filter(j => {
    if (!j.createdAt) return true; // don't hide jobs accidentally

    const jobDate = startOfDay(new Date(j.createdAt));
    const diffDays =
      Math.floor((today - jobDate) / (1000 * 60 * 60 * 24));

    // TODAY
    if (filters.postedWithin === "0") {
      return diffDays === 0;
    }

    // OLDER THAN 6 MONTHS
    if (filters.postedWithin === "older") {
      return diffDays > 180;
    }

    // LAST X DAYS
    return diffDays >= 0 && diffDays <= Number(filters.postedWithin);
  });
}



    setFiltered(result);
  };

  return (
    <div className="d-flex min-vh-100 bg-light">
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
         className=" flex items-center gap-3 px-4 py-3 rounded-lg text-gray-800 hover:bg-blue-100 transition-colors font-semibold shadow-sm list-group-item list-group-item-action active fw-bold  py-3 mb-3 flex items-center gap-2"
         onClick={() => router.push("/user/jobs")}
       >
         <i className="fw-bold fas fa-briefcase"></i> &nbsp; Jobs
       </button>
   
       <button
         className=" flex items-center gap-3 px-4 py-3 rounded-lg text-gray-800 hover:bg-blue-100 transition-colors font-semibold shadow-sm list-group-item list-group-item-action text-black   py-3 mb-3 flex items-center gap-2"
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


      {/* MAIN CONTENT */}
      <main 
  className="flex-fill p-4"
  style={{ marginLeft: "260px" }}
>

        <h3 className="fw-bold mb-4">Search Jobs</h3>

        {/* FILTERS */}
        <div className="card shadow-sm mb-4">
          <div className="card-body">
            <div className="row g-3">

              <div className="col-md-3">
                <input className="form-control" name="title"
                  placeholder="Job title" onChange={handleChange} />
              </div>

              <div className="col-md-3">
                <input className="form-control" name="location"
                  placeholder="Location" onChange={handleChange} />
              </div>
<div className="col-md-2">
  <select
    name="postedWithin"
    className="form-select"
    onChange={handleChange}
  >
    <option value="">Posted</option>
        <option value="0">Today</option>

    <option value="1">Last day</option>
    <option value="7">Last week</option>
    <option value="30">Last month</option>
    <option value="180">Last 6 months</option>
    <option value="older">Older</option>
  </select>
</div>

              <div className="col-md-2">
                <select className="form-select" name="workMode"
                  onChange={handleChange}>
                  <option value="">Work Mode</option>
                  <option value="WFH">WFH</option>
                  <option value="REMOTE">Remote</option>
                  <option value="HYBRID">Hybrid</option>
                  <option value="ONSITE">Onsite</option>
                </select>
              </div>

              <div className="col-md-2">
                <select className="form-select" name="experienceLevel"
                  onChange={handleChange}>
                  <option value="">Experience</option>
                  <option value="FRESHER">Fresher</option>
                  <option value="JUNIOR">Junior</option>
                  <option value="MID">Mid</option>
                  <option value="SENIOR">Senior</option>
                </select>
              </div>

              <div className="col-md-1">
                <input className="form-control" name="minSalary"
                  placeholder="Min" onChange={handleChange} />
              </div>

              <div className="col-md-1">
                <input className="form-control" name="maxSalary"
                  placeholder="Max" onChange={handleChange} />
              </div>
            </div>

            <button className="btn btn-primary mt-3"
              onClick={applyFilters}>
              Apply Filters
            </button>
          </div>
        </div>

        {/* JOB CARDS */}
        {filtered.length === 0 && (
          <p className="text-muted">No jobs found</p>
        )}

        <div className="row">
          {filtered.map(job => (
            <div key={job.id} className="col-md-6 col-lg-4 mb-4">
              <div className="card h-100 border-0 shadow-sm job-card">

                <div className="card-body d-flex flex-column">

                  <h5 className="fw-bold text-primary">{job.title}</h5>

                  <p className="mb-1">
                    {job.companyName} — {job.location}
                  </p>

                  <div className="mb-2">
                    <span className="btn btn-outline-warning btn-sm me-2">
                      {job.workMode}
                    </span>
                    <span className="btn btn-outline-info btn-sm me-2">
                      {job.experienceLevel}
                    </span>
                    <span className="btn btn-outline-success btn-sm">
                      ₹ {job.salary}
                    </span>
                  </div>

                  <p className="mb-1">
                    <strong>Skills:</strong> {job.skills}
                  </p>

                  <p className="mb-3">
                    <strong>Vacancies:</strong> {job.vacancies}
                  </p>

                  <Link
                    href={`/user/jobs/${job.id}`}
                    className="btn btn-primary mt-auto">
                    Apply Now
                  </Link>

                </div>
              </div>
            </div>
          ))}
        </div>

      </main>

      {/* HOVER EFFECT */}
      <style jsx>{`
        .job-card {
          border-radius: 14px;
          transition: all 0.3s ease;
        }
        .job-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
        }
      `}</style>

    </div>
  );
}
