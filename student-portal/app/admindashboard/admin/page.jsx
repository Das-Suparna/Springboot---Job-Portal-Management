"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "../../services/api";
import { useRouter } from "next/navigation";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { useSession } from "next-auth/react";
import CountUp from "react-countup";

export default function AdminLayout({ children }) {
  const { data: session, status } = useSession();
  const router = useRouter();

  // State for dashboard stats
  const [stats, setStats] = useState({
    totalUsers: 0,
    recruiters: 0,
    candidates: 0,
    jobsPosted: 0,
  });

  // Fetch stats from backend
  const fetchStats = async () => {
    try {
      const users = await api("/auth/users", "GET"); // Get all users
      const jobs = await api("/jobs", "GET"); // Get all jobs

      const totalUsers = users.length;
      const recruiters = users.filter(u => u.role === "RECRUITER").length;
      const candidates = users.filter(u => u.role === "CANDIDATE").length;
      const jobsPosted = jobs.length;

      setStats({ totalUsers, recruiters, candidates, jobsPosted });
    } catch (err) {
      console.error("Failed to fetch dashboard stats:", err);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <div className="d-flex min-vh-100 bg-white">
      {/* Sidebar */}
      <aside
        className="w-64 bg-white shadow-md p-6 flex flex-col position-fixed"
        style={{
          width: "250px",
          height: "100vh",
          top: 0,
          left: 0,
          overflow: "hidden",
        }}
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

          {/* Logout Button */}
          <div className="mt-auto px-4">
            <button
              className="flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-red-500 text-white font-semibold hover:bg-red-600 shadow-md transition-colors"
              onClick={() => router.push("/")}
            >
              <i className="fas fa-sign-out-alt"></i> Logout
            </button>
          </div>
        </nav>
      </aside>

      {/* Main content */}
<main className="flex-fill p-6 bg-white" style={{ marginLeft: "260px" }}>
  {/* Top Navbar */}
  <nav className="navbar bg-white border-bottom shadow-sm px-4 mb-4 rounded">
    <span className="navbar-text fw-bold fs-5">Admin Dashboard</span>
    <span   className="btn btn-outline-primary btn-sm ms-auto">
      <i className="fas fa-home me-1"></i> Home
    </span>
  </nav>

  <main className="p-4 flex-grow-1 overflow-auto">
    {children || (
      <>
        <h3 className="fw-bold mb-4">Overview</h3>

        {/* Stats Cards */}
        <div className="row ">
  {[
    { title: "Total Users", value: stats.totalUsers, icon: "fas fa-users" },
    { title: "Recruiters", value: stats.recruiters, icon: "fas fa-user-tie" },
    { title: "Candidates", value: stats.candidates, icon: "fas fa-user-graduate" },
    { title: "Jobs Posted", value: stats.jobsPosted, icon: "fas fa-briefcase" },
  ].map((stat, i) => (
    <div className="col-md-6" key={i} >
      <div
        className="card border-0 rounded-4 shadow-sm h-100 p-4 "
        style={{ transition: "all 0.3s ease" , maxWidth:"450px" }}  
      >
        <div className="card-body d-flex justify-content-between align-items-center  py-4">
          
          {/* LEFT CONTENT */}
          <div>
            <h5 className="text-muted mb-1 fw-semibold">{stat.title}</h5>
            <h2 className="fw-bold mb-2 text-dark">
              <CountUp end={stat.value} duration={1.5} separator="," />
            </h2>

             
          </div>

          {/* RIGHT ICON */}
          <div
            className="bg-light   d-flex align-items-center justify-content-center shadow-sm"
            style={{ width: "60px", height: "60px" }}
          >
            <i style={{fontSize:"80px"}} className={`${stat.icon} fa-2x text-dark`}></i>
          </div>

        </div>
      </div>
    </div>
  ))}
</div>

       

        {/* Hover and transition effects */}
        <style jsx>{`
          .card:hover {
            transform: translateY(-7px);
            box-shadow: 0 12px 25px rgba(0,0,0,0.2);
          }
          .progress-bar {
            transition: width 1s ease-in-out;
          }
        `}</style>
      </>
    )}
  </main>
</main>


    </div>
  );
}
