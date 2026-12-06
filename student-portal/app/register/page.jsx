/*
"use client";
import { useState } from "react";
import { api } from "../services/api";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "CANDIDATE" });
  const router = useRouter();

  const register = async () => {
    await api("/auth/register", "POST", form);
    router.push("/login");
  };

  return (
    <div>
      <h2>Register</h2>
      <input required
      placeholder="Name" onChange={e => setForm({ ...form, name: e.target.value })} />
      <input required
      placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })} />
      <input type="password" required
      placeholder="Password" onChange={e => setForm({ ...form, password: e.target.value })} />
      <select onChange={e => setForm({ ...form, role: e.target.value })}>
        <option value="CANDIDATE">Candidate</option>
        <option value="RECRUITER">Recruiter</option>
      </select>
      <button onClick={register}>Register</button>
    </div>
  );
}
*/


"use client";

import { useState } from "react";
import { api } from "../services/api"; 
import { useRouter } from "next/navigation";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "CANDIDATE",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const register = async () => {
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const user = await api("/auth/register", "POST", form);

      if (user && user.id) {
        setSuccess("Registration successful! Redirecting to login...");
        setTimeout(() => router.push("/login"), 1500);
      } else {
        setError("Registration failed. Please try again.");
      }
    } catch (err) {
       setError(err.message || "Registration failed. Email might already exist.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ fontFamily: "'Space Grotesk', sans-serif", minHeight: "100vh", background: "#f8f9fa",  }}>
     
      <nav className="navbar navbar-expand-lg bg-white fixed-top border-bottom shadow" style={{height:"80px"}}>
        <div className="container">
          <a href="/" className="navbar-brand fw-bold d-flex align-items-center gap-2">
            <span className="bg-primary text-white rounded px-2">💼</span>
            CareerSkillCraft
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="" id="mainNav">
            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
              <li className="nav-item">
                <a href="" className="nav-link text-primary fw-bold" > Start Today & Join Us !</a>
              </li>
              <li className="nav-item">
                <a href="/#testimonials" className="nav-link" style={{"color":"black"}}>Testimonials</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <div className="container ">
        <br/>
        <div className="row align-items-center shadow bg-white rounded overflow-hidden">
 
            <div className="col-lg-6 d-none d-lg-flex flex-column justify-content-center p-5" >
           <br/>
          <center> <div className="bg-white bg-opacity-75 text-dark p-4 rounded shadow mb-4">
    <h2 className="fw-bold mb-3">Welcome to CareerSkillCraft</h2>
    <p className="mb-0">
      Join thousands of job seekers and recruiters. Build your career,
      apply to jobs, or post openings effortlessly.
    </p>
                 <img width="430px" src="https://img.freepik.com/premium-vector/virtual-job-fair-illustration-concept_108061-1031.jpg?semt=ais_hybrid&w=740&q=80"></img>

  </div>
    </center>        
          </div>

          {/* Right: Registration Form */}
          <div className="col-lg-6 p-4 rounded shadow">
            <h2 className="fw-bold mb-4 text-center">Create Account</h2>
            <center style={{"margin-top":"-5px"}}><span className="fw-semibold" style={{"color": "red"}}>* All Fields are Mandatory</span></center>
            {error && <div className="alert alert-danger">{error}</div>}
            {success && <div className="alert alert-success">{success}</div>}

            <div className="mb-3">
              <label htmlFor="nameInput" className="form-label fw-bold"><span style={{"color": "red"}}>*</span>  Name</label>
              <input
                type="text"
                id="nameInput"
                required
                placeholder="Enter Name"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                className="form-control"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="emailInput" className="form-label fw-bold"><span style={{"color": "red"}}>*</span>  Email</label>
              <input
                type="email"
                id="emailInput"
                required
                placeholder="Enter Email"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                className="form-control"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="passwordInput" className="form-label fw-bold"><span style={{"color": "red"}}>*</span>  Password</label>
              <input
                type="password"
                id="passwordInput"
                required
                placeholder="Enter Password"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                className="form-control"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="roleSelect" className="form-label fw-bold"><span style={{"color": "red"}}>*</span>  Select Role</label>
              <select
                id="roleSelect"
                required
                placeholder="Enter "
                value={form.role}
                onChange={e => setForm({ ...form, role: e.target.value })}
                className="form-select"
              >
                <option value="CANDIDATE">Candidate</option>
                <option value="RECRUITER">Recruiter</option>
              </select>
            </div>

            <button
              onClick={register}
              className="btn btn-primary w-100 py-2"
              disabled={loading}
            >
              {loading ? "Registering..." : "Register"}
            </button>

            <p className="text-center mt-3 text-muted">
              Already have an account? <a href="/login" className="text-primary">Login</a>
            </p>
          </div>

        </div>
      </div>
      <footer className="text-center py-4 text-muted bg-white fw-bold">
        &copy; 2026 CareerSkillCraft . All Rights Reserved
      </footer>
    </main>
  );
}   
