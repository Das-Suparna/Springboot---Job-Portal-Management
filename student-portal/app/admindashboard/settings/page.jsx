"use client";

import { useRouter } from "next/navigation";
import "bootstrap/dist/css/bootstrap.min.css";
 import "@fortawesome/fontawesome-free/css/all.min.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
export default function SettingsPage() {
  const router = useRouter();

  return (
    <div className="d-flex min-vh-100 bg-light">

      {/* SIDEBAR */}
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
    <main className="container py-5"  style={{ marginLeft: "260px" }}>
        <h3 className="fw-bold mb-4">Settings</h3>

        {/* PROFILE SETTINGS */}
        <div className="card shadow-sm mb-4">
          <div className="card-body">
            <h5 className="fw-bold mb-3">Profile</h5>

            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input className="form-control" placeholder="Enter name" />
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input className="form-control" type="email" placeholder="Enter email" />
            </div>

            <button className="btn btn-primary">
              Save Changes
            </button>
          </div>
        </div>

        {/* PASSWORD SETTINGS */}
        <div className="card shadow-sm mb-4">
          <div className="card-body">
            <h5 className="fw-bold mb-3">Change Password</h5>

            <div className="mb-3">
              <label className="form-label">Current Password</label>
              <input type="password" className="form-control" />
            </div>

            <div className="mb-3">
              <label className="form-label">New Password</label>
              <input type="password" className="form-control" />
            </div>

            <div className="mb-3">
              <label className="form-label">Confirm New Password</label>
              <input type="password" className="form-control" />
            </div>

            <button className="btn btn-warning">
              Update Password
            </button>
          </div>
        </div>

        {/* DANGER ZONE */}
        <div className="card shadow-sm border-danger">
          <div className="card-body">
            <h5 className="fw-bold text-danger mb-3">Danger Zone</h5>
            <p className="text-muted">
              This action cannot be undone.
            </p>
            <button className="btn btn-outline-danger">
              Delete Account
            </button>
          </div>
        </div>

      </main>
    </div>
  );
}
