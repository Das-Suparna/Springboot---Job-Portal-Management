"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";
 import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import "@fortawesome/fontawesome-free/css/all.min.css";

export default function SettingsPage() {
  const router = useRouter();
  const { data: session, status } = useSession();

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔹 FETCH CANDIDATE PROFILE (FRONTEND FIX)
  useEffect(() => {
    if (status !== "authenticated") return;

    const fetchCandidate = async () => {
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

        const users = await res.json(); // array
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

    fetchCandidate();
  }, [status, session]);

  if (status === "loading" || loading) {
    return <p className="p-4">Loading...</p>;
  }

  return (
   <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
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
         className=" flex items-center gap-3 px-4 py-3 rounded-lg text-gray-800 hover:bg-blue-100 transition-colors font-semibold shadow-sm list-group-item list-group-item-action text-black  py-3 mb-3 flex items-center gap-2"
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
         className=" flex items-center gap-3 px-4 py-3 rounded-lg text-gray-800 hover:bg-blue-100 transition-colors font-semibold shadow-sm list-group-item flex items-center gap-3 px-4 py-3 rounded-lg text-gray-800 hover:bg-blue-100 transition-colors font-semibold shadow-sm list-group-item-action active fw-bold  py-3 mb-3 flex items-center gap-2"
         onClick={() => router.push("/user/settings")}
       >
         <i className="fw-bold fas fa-cuser"></i> &nbsp; Profile
       </button>
     </div>
   
     <button
       className="btn btn-danger w-100 py-3 fw-bold mt-4  "
       onClick={() => signOut({ callbackUrl: "/login" })}
     >
       <i className="fw-bold fas fa-sign-out-alt"></i> Logout
     </button>
   </aside>



      <main className="flex-fill p-4" style={{ marginLeft: "260px" }}>
   <br />  <br />
         <h3 className="fw-bold mb-4">Settings</h3>

        {/* PROFILE SETTINGS */}
        <div className="card shadow-sm mb-4">
          <div className="card-body">
            <h5 className="fw-bold mb-3">Profile</h5>

            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input
                className="form-control"
                value={profile?.name || ""}
                readOnly
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                className="form-control"
                type="email"
                value={profile?.email || ""}
                readOnly
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Role</label>
              <input
                className="form-control"
                type="email"
                value={profile?.role || ""}
                readOnly
              />
            </div>

            
          </div>
        </div>

       
      </main>
    </div>
  );
}
