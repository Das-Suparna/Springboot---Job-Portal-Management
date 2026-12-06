"use client";

import { useEffect, useState } from "react";
import { api } from "../../services/api";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import "@fortawesome/fontawesome-free/css/all.min.css";

import { useRouter } from "next/navigation";

export default function RecruitersPage() {
  const [recruiters, setRecruiters] = useState([]);
  const router = useRouter();

  useEffect(() => {
    api("/auth/users?role=RECRUITER", "GET").then(setRecruiters);
  }, []);

  return (
    <div className="flex min-h-screen bg-white-100">
      {/* Sidebar */}
       {/* Sidebar */}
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
      onClick={() => router.push("/admindashboard/recruiters")}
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
    <main className="container py-5" style={{ marginLeft: "260px" }}>
                     <h2 className="mb-4">Recruiters</h2>

      <table className="table table-bordered">
        <thead className="table-light">
          <tr>
            <th>ID</th><th>Name</th><th>Email</th>
          </tr>
        </thead>
        <tbody>
          {recruiters.map(r => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.name}</td>
              <td>{r.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
   </main>
   </div>
  );
}
