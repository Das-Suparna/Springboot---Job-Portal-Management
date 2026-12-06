"use client";

import { useEffect, useState } from "react";
import { api } from "../../services/api";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import "@fortawesome/fontawesome-free/css/all.min.css";

import { useRouter } from "next/navigation";

export default function RecruitersPage() {

  const [form, setForm] = useState({ name: "", email: "" });
const [editForm, setEditForm] = useState({ name: "", email: "" });
const [editId, setEditId] = useState(null);

  const [recruiters, setRecruiters] = useState([]);
  const router = useRouter();

  const refresh = () => {
  api("/auth/users?role=RECRUITER", "GET").then(setRecruiters);
};

const handleAdd = async () => {
  if (!form.name || !form.email) return alert("All fields required");

  await api("/auth/users", "POST", {
    ...form,
    role: "RECRUITER",
  });

  setForm({ name: "", email: "" });
  refresh();
};

const startEdit = (recruiter) => {
  setEditId(recruiter.id);
  setEditForm({ name: recruiter.name, email: recruiter.email });
};

const handleUpdate = async () => {
  await api(`/auth/users/${editId}`, "PUT", editForm);
  setEditId(null);
  refresh();
};

const handleDelete = async (id) => {
  if (!confirm("Delete this recruiter?")) return;
  await api(`/auth/users/${id}`, "DELETE");
  refresh();
};

  useEffect(() => {
    api("/auth/users?role=RECRUITER", "GET").then(setRecruiters);
  }, []);

  return (
    <div className="flex min-h-screen bg-white-100">
      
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
    <main className="container-fluid py-5" style={{ marginLeft: "260px" }}>
  {/* Header */}
  <div className="d-flex justify-content-between align-items-center mb-4">
    <div>
      <h2 className="fw-bold mb-1">Recruiters</h2>
      <p className="text-muted mb-0">Add, edit and manage recruiters</p>
    </div>
  </div>

  {/* ADD FORM */}
  <div className="card shadow-sm border-0 mb-4">
    <div className="card-body">
      <h5 className="fw-semibold mb-3">Add Recruiter</h5>
      <div className="row g-3">
        <div className="col-md-4">
          <input
            type="text"
            className="form-control"
            placeholder="Name"
            value={form.name || ""}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>
        <div className="col-md-4">
          <input
            type="email"
            className="form-control"
            placeholder="Email"
            value={form.email || ""}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>
        <div className="col-md-4">
          <button className="btn btn-primary w-100" onClick={handleAdd}>
            <i className="fas fa-user-plus me-2"></i>Add Recruiter
          </button>
        </div>
      </div>
    </div>
  </div>

  {/* TABLE */}
  <div className="card shadow-sm border-0">
    <div className="card-body p-0">
      <table className="table table-hover align-middle mb-0">
        <thead className="table-light">
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Email</th>
            <th className="text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          {recruiters.length === 0 ? (
            <tr>
              <td colSpan="4" className="text-center py-4 text-muted">
                No recruiters found
              </td>
            </tr>
          ) : (
            recruiters.map((r, index) => (
              <tr key={r.id}>
                <td>{index + 1}</td>

                {/* NAME */}
                <td>
                  {editId === r.id ? (
                    <input
                      className="form-control"
                      value={editForm.name}
                      onChange={(e) =>
                        setEditForm({ ...editForm, name: e.target.value })
                      }
                    />
                  ) : (
                    <span className="fw-semibold">{r.name}</span>
                  )}
                </td>

                {/* EMAIL */}
                <td>
                  {editId === r.id ? (
                    <input
                      className="form-control"
                      value={editForm.email}
                      onChange={(e) =>
                        setEditForm({ ...editForm, email: e.target.value })
                      }
                    />
                  ) : (
                    r.email
                  )}
                </td>

                {/* ACTIONS */}
                <td className="text-center">
                  {editId === r.id ? (
                    <>
                      <button
                        className="btn btn-sm btn-success me-2"
                        onClick={handleUpdate}
                      >
                        <i className="fas fa-check"></i>
                      </button>
                      <button
                        className="btn btn-sm btn-secondary"
                        onClick={() => setEditId(null)}
                      >
                        <i className="fas fa-times"></i>
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        className="btn btn-sm btn-outline-primary me-2"
                        onClick={() => startEdit(r)}
                      >
                        <i className="fas fa-edit"></i>
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDelete(r.id)}
                      >
                        <i className="fas fa-trash"></i>
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  </div>
</main>
   </div>
  );
}
