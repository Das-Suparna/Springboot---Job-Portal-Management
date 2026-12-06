"use client";

import { signIn } from "next-auth/react";
import { useState, useEffect } from "react";
import { login, api } from "../services/api";
import { useRouter } from "next/navigation";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";

export default function RecruiterLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleLogin = async () => {
  setError("");
  setLoading(true);

  try {
    await login({ email, password });

     const users = await api("/auth/users", "GET");

     const loggedUser = users.find(
      (u) => u.email === email
    );

    if (!loggedUser) {
      throw new Error("User not found");
    }

     if (loggedUser.role !== "RECRUITER") {
      setError("Access denied. Recruiter login only.");
      return;
    }

     router.push("/recruiter/dashboard");

  } catch (err) {
    setError("Invalid email, password, or role");
  } finally {
    setLoading(false);
  }
};


  return (
    <main style={{ minHeight: "100vh", background: "#f8f9fa" }}>

      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg bg-white fixed-top border-bottom shadow" style={{ height: "80px" }}>
        <div className="container">
          <a href="/" className="navbar-brand fw-bold d-flex align-items-center gap-2">
            <span className="bg-primary text-white rounded px-2">💼</span>
            CareerSkillCraft
          </a>
        </div>
      </nav>

      <div className="container" style={{ marginTop: "20px" }}>
        <div className="row align-items-center shadow bg-white rounded overflow-hidden">

          {/* LOGIN FORM */}
          <div className="col-lg-6 p-5 shadow">
            
             <h2 className="fw-bold mb-4 text-center">CareerSkillCraft Recruiter Login</h2>

            <center>
              <span className="fw-semibold " style={{color:"red"}}>
                * Recruiter access only
              </span>
            </center><br/>

            {error && <div className="alert alert-danger mt-3">{error}</div>}

            <div className="mb-3 mt-4">
              <label className="form-label fw-bold">
                <span className="" style={{color:"red"}}>*</span> Email
              </label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter recruiter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-bold">
                <span className="" style={{color:"red"}}>*</span> Password
              </label>
              <input
                type="password"
                className="form-control"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              onClick={handleLogin}
              className="btn btn-primary w-100 py-2"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login as Recruiter"}
            </button>

            <p className="text-center mt-3 text-muted">
             <br/> Not a recruiter?{" "}
              <a href="/login" className="text-primary fw-semibold">
                User Login
              </a>
            </p>
          </div>

          {/* INFO PANEL */}
  



           <div className="col-lg-6 d-none d-lg-flex flex-column justify-content-center p-5">
             <br/>
            <center>
              <div className="bg-white bg-opacity-75 text-dark p-4 rounded shadow mb-4">
                <h3 className="fw-bold mb-3">Recruiter Dashboard Access</h3>
                <p className="mb-2">
                     Login to post jobs, manage applications,
                  and hire top talent efficiently.
                </p> 
                <img
                  width="405px"
                  src="https://img.freepik.com/free-vector/hiring-concept-illustration_114360-532.jpg"
                  alt="Login"
                />
              </div>
            </center>
          </div>

        </div>
      </div>

      <footer className="text-center py-4 text-muted bg-white fw-bold mt-5">
        &copy; 2026 CareerSkillCraft. All Rights Reserved
      </footer>
    </main>
  );
}
