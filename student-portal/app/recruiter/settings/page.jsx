"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import "@fortawesome/fontawesome-free/css/all.min.css";

export default function SettingsPage() {
  const router = useRouter();
  const { data: session, status } = useSession();

  const [profile, setProfile] = useState(null);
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

        const users = await res.json(); // ✅ ARRAY

        // ✅ Match by session email
        const user = users.find(
          (u) => u.email === session.user.email
        );

        if (!user) {
          throw new Error("User not found");
        }

        setProfile(user);
      } catch (err) {
        console.error("Profile error:", err);
        signOut({ callbackUrl: "/login" });
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [status, session]);

  if (status === "loading" || loading) {
    return <div className="p-5 text-center">Loading profile...</div>;
  }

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
      className=" flex items-center gap-3 px-4 py-3 rounded-lg text-gray-800 hover:bg-blue-100 transition-colors font-semibold shadow-sm"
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

      {/* MAIN */}
     <main className="container py-5" style={{ marginLeft: "260px", minHeight: "100vh" }}>
<br/>
<center>
  <div className="card shadow-lg rounded-4 border-0" style={{maxWidth:"600px"}}>
    <div className="card-body p-5">

      <h3  className="fw-bold mb-5 text-primary">Profile</h3>

      {/* Profile Info */}
      <div className="mb-4">
        <label style={{float:"left"}} className="form-label fw-semibold">Full Name</label>
        <input
          type="text"
          className="form-control shadow-sm"
          value={profile.name}
          disabled
          style={{ backgroundColor: "#f8f9fa" }}
        />
      </div>

      <div className="mb-4">
        <label style={{float:"left"}} className="form-label fw-semibold">Email</label>
        <input
          type="email"
          className="form-control shadow-sm"
          value={profile.email}
          disabled
          style={{ backgroundColor: "#f8f9fa" }}
        />
      </div>

      <div className="mb-4">
        <label style={{float:"left"}} className="form-label fw-semibold">Role</label>
        <input
          type="text"
          className="form-control shadow-sm"
          value={profile.role}
          disabled
          style={{ backgroundColor: "#f8f9fa" }}
        />
      </div>
 

    </div>
  </div>
  </center>
</main>

    </div>
  );
}
