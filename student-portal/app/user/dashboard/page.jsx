"use client";

import { useEffect, useState } from "react";
import { api } from "../../services/api";
import { useRouter } from "next/navigation";
 import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import "@fortawesome/fontawesome-free/css/all.min.css";

import { signOut } from "next-auth/react";
import { useSession } from "next-auth/react";

export default function CandidateDashboard() {
const { data: session, status } = useSession();


  const router = useRouter();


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
      className=" flex items-center gap-3 px-4 py-3 rounded-lg text-gray-800 hover:bg-blue-100 transition-colors font-semibold shadow-sm list-group-item list-group-item-action active fw-bold py-3 mb-3 flex items-center gap-2"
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
      className=" flex items-center gap-3 px-4 py-3 rounded-lg text-gray-800 hover:bg-blue-100 transition-colors font-semibold shadow-sm list-group-item list-group-item-action text-black py-3 mb-3 flex items-center gap-2"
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

<main className="flex-fill p-6 bg-gray-100" style={{ marginLeft: "260px" }}>
  <br></br>
  <div className="bg-white shadow-xl rounded-lg p-8 w-full">
    {/* Header */}
    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
      <div className="flex items-center space-x-6 mb-4 md:mb-0">
        {/* Avatar */}
        <div className="h-20 w-20 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center text-3xl font-bold text-white shadow-lg">
          {profile?.name?.[0] || "C"}
        </div>
        {/* Name and Role */}
        <div>
          <h1 className="text-4xl font-bold text-gray-800">{profile?.name || "Candidate"}</h1>
          <p className="text-gray-500 text-lg mt-1">{profile?.role || "USER"}</p>
        </div>
      </div>

     
    </div>

    {/* Profile Details */}<br/>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8  text-gray-700">
      <div className="flex flex-col card">
        <p className="font-bold text-gray-600 flex items-center gap-2">User ID
        </p>
        <p className="text-gray-800 text-lg">{profile?.id || "-"}</p>
      </div>

      <div className="flex flex-col card">
        <p className="font-bold text-gray-600 flex items-center gap-2">Email
        </p>
        <p className="text-gray-800 text-lg">{profile?.email || "-"}</p>
      </div>

      <div className="flex flex-col card">
        <p className="font-bold text-gray-600 flex items-center gap-2">Role
        </p>
        <p className="text-gray-800 text-lg">{profile?.role || "USER"}</p>
      </div>
    </div>
<br/>
    {/* Profile Completion */}
     
    {/* Optional: Add more sections */}
    {/* <div className="bg-gray-50 p-4 rounded-lg shadow-inner">
      <h3 className="font-semibold text-gray-700 mb-2">Recent Activities</h3>
      <p className="text-gray-600">No recent activities</p>
    </div> */}
  </div>
</main>


    </div>
  );
}
