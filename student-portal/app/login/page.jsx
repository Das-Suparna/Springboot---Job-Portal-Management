/*

"use client";

import { useState } from "react";
import { login } from "../services/api";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async () => {
    try {
      await login({ email, password });
      router.push("/jobs");
    } catch (err) {
      setError("Invalid email or password");
    }
  };

  return (
    <div>
      <h2>Login</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <input
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />

      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}


*/


"use client";
import { signIn } from 'next-auth/react';

import { useState } from "react";
import { login } from "../services/api";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import { useSession } from "next-auth/react";

export default function LoginPage() {
    const { data: session, status } = useSession();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

   useEffect(() => {
    if (status === "authenticated") {
    // router.push("/user/dashboard");
    }
  }, [status, router]);
  

  
  const handleLogin = async () => {

     const result = await signIn('credentials', {
      redirect: false,
      email,
      password    });

    setError("");
    setLoading(true);
    try {
      await login({ email, password });
      router.push("/user/dashboard");
    } catch (err) {
      setError("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  

  return (
    <main style={{ fontFamily: "'Space Grotesk', sans-serif", minHeight: "100vh", background: "#f8f9fa" }}>

      {/* NAVBAR — EXACT AS YOU GAVE */}
      <nav className="navbar navbar-expand-lg bg-white fixed-top border-bottom shadow" style={{ height: "80px" }}>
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
                <a href="" className="nav-link text-primary fw-bold">
                  Start Today & Join Us !
                </a>
              </li>
              <li className="nav-item">
                <a href="/#testimonials" className="nav-link" style={{ color: "black" }}>
                  Testimonials
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container">
        <br />

        <div className="row align-items-center shadow bg-white rounded overflow-hidden">


          {/* RIGHT SIDE — LOGIN FORM */}
          <div className="col-lg-6 p-5 rounded shadow">
            <h2 className="fw-bold mb-4 text-center">CareerSkillCraft Login</h2>
            <center  ><span className="fw-semibold" style={{"color": "red"}}>* All Fields are Mandatory</span></center>

            {error && <div className="alert alert-danger">{error}</div>}
<br/>
            <div className="mb-3">
              <label className="form-label fw-bold">
                <span style={{ color: "red" }}>*</span> Email
              </label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter Email"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-bold">
                <span style={{ color: "red" }}>*</span> Password
              </label>
              <input
                type="password"
                className="form-control"
                placeholder="Enter Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>

            <button
              onClick={handleLogin}
              className="btn btn-primary w-100 py-2"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </button>


<div className="text-center mt-2"><br />
  <a
    href="/forgot-password"
    className="text-decoration-none fw-semibold"
    style={{ fontSize: "14px" }}
  >
    Forgot password? Click here
  </a>
</div>
            <p className="text-center mt-3 text-muted">
              Don’t have an account?{" "}
              <a href="/register" className="text-primary fw-semibold">
                Register
              </a>
            </p>

            
          </div>


          {/* LEFT SIDE — SAME AS REGISTER */}
          <div className="col-lg-6 d-none d-lg-flex flex-column justify-content-center p-5">
            <br />
            <center>
              <div className="bg-white bg-opacity-75 text-dark p-4 rounded shadow mb-6">
                <h3 className="fw-bold mb-3">Welcome Back to CareerSkillCraft</h3>
                <p className="mb-2">
                  Login to access jobs, manage applications,
                  and connect with recruiters effortlessly.
                </p><br />
                <img
                  width="430px"
                  src="https://img.freepik.com/free-vector/gradient-career-cushioning-illustration_52683-140254.jpg?semt=ais_hybrid&w=740&q=80"
                  alt="Login"
                />
              </div>
            </center>
          </div>





        </div>


        
      </div>

      <footer className="text-center py-4 text-muted bg-white fw-bold">
        &copy; 2026 CareerSkillCraft . All Rights Reserved
      </footer>

    </main>
  );
}
