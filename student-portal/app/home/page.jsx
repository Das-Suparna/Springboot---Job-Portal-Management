
"use client";

import React, { useState } from "react";
 import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import './style.css';
 import Link from 'next/link';
 
import Head from "next/head";

export default function Dashboard() {
  return (
    <>
      <Head>
        <title>CareerSkillCraft | Hire & Get Hired</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />

         
      </Head>
<style jsx>{`
  @keyframes slideLeft {
    from { opacity: 0; transform: translateX(-80px); }
    to { opacity: 1; transform: translateX(0); }
  }

  @keyframes slideRight {
    from { opacity: 0; transform: translateX(80px); }
    to { opacity: 1; transform: translateX(0); }
  }

  .slide-left {
    animation: slideLeft 1s ease forwards;
  }

  .slide-right {
    animation: slideRight 1s ease forwards;
  }

  .fade-in {
    opacity: 0;
    animation: fadeIn 1s ease forwards;
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }#
    .brand-gradient {
  background: linear-gradient(135deg, #0d6efd, #6610f2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
  .nav-link{
  font-weight:550;
  color:#c5c7caff;
  }
`}</style>

      <main style={{ fontFamily: "'Space Grotesk', sans-serif" ,     paddingTop: "50px",}}>

        
<nav className="navbar navbar-expand-lg bg-white fixed-top border-bottom shadow">
  <div className="container">
    <Link href="/" className="navbar-brand fw-bold d-flex align-items-center gap-2  brand-gradient">
      <span className="bg-primary text-white rounded px-2">💼</span>
      CareerSkillCraft
    </Link>

    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#mainNav"
    >
      <span className="navbar-toggler-icon"></span>
    </button>
{/* collapse navbar-collapse */}
    <div className="" id="mainNav">
      <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
        <li className="nav-item" >
          <a href="#about" className="nav-link" style={{"color":"black"}} >About</a>
        </li>
        <li className="nav-item" >
          <a href="#jobs" className="nav-link" style={{"color":"black"}} >Features</a>
        </li>
        <li className="nav-item">
          <a href="#recruiters" className="nav-link" style={{"color":"black"}}>Recruiters</a>
        </li>
        <li className="nav-item">
          <a href="#testimonials" className="nav-link" style={{"color":"black"}}>Testimonials</a>
        </li>
        <li className="nav-item ms-lg-3">
          <a href="/login" className="btn btn-outline-primary me-2">Login</a>
          <a href="/register" className="btn btn-primary">Register</a>
        </li>

        <li className="nav-item">
          <a href="/login-recruiter" className="btn btn-outline-warning me-2" style={{"color":""}}>Sign Up As Employee</a>
        </li>
      </ul>
    </div>
  </div>
</nav>

         {/* ================= HERO ================= */}
        <section className="py-6 py-lg-7 mt-6 mt-lg-7  shadow " id="about">
          <div className="container">
            <div className="row align-items-center g-5">

              <div className="col-lg-6 slide-left">
                <span className="badge bg-white text-secondary  border mb-3" >
                  ●  &nbsp;AI-powered job matching
                </span><br/>
                 <h1 className="fw-bold display-5">
                Build your career with{" "}
                  <span className="text-primary  brand-gradient">CareerSkillCraft</span>
                </h1>
            <br />
                <p className="text-muted fs-5">
                  A modern job portal connecting recruiters and job seekers.
                </p>
          
                <div className="d-flex gap-3 my-4 flex-wrap">
                  <a href="/login" className="btn btn-primary btn-lg">
                    Find Jobs →
                  </a>
                  <a href="/login-recruiter" className="btn btn-outline-secondary btn-lg">
                    Post a Job
                  </a>
                </div>
<br />
                <div className="row text-center text-lg-start">
                  <div className="col ">
                    <h3 className="fw-bold">25K+</h3>
                    <small className="text-muted">Active Jobs</small>
                  </div>
                  <div className="col ">
                    <h3 className="fw-bold">10K+</h3>
                    <small className="text-muted">Companies</small>
                  </div>
                  <div className="col ">
                    <h3 className="fw-bold">1M+</h3>
                    <small className="text-muted">Job Seekers</small>
                  </div>
                </div>
              </div>

              {/* JOB SEARCH CARD */}
              <div className="col-lg-6 slide-right">
                <div className="">
                  <div className="">
            
          
              
                  <img src="https://img.freepik.com/free-vector/gradient-career-cushioning-illustration_52683-140257.jpg?semt=ais_hybrid&w=740&q=80"></img>

                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>
        <br />

{/* ================= FEATURES ================= */}
<section id="jobs" className="py-5">
  <div className="container text-center">
    <span className="text-primary fw-semibold text-uppercase small">
      Features
    </span>
    <h2 className="fw-bold mb-4">
      Everything you need for hiring & job search
    </h2>

    <div className="row g-4 mt-3">
      {[
        ["bi-cpu", "Smart Job Matching", "AI-based job recommendations"],
        ["bi-patch-check", "Verified Companies", "100% trusted employer profiles"],
        ["bi-kanban", "Application Tracking", "Track job applications easily"],
      ].map(([icon, title, desc], i) => (
        <div className="col-md-4" key={i}>
          <div className="card h-100 border-0 shadow feature-card">
            <div className="card-body p-4">
              <div className="icon-box  text-primary mb-3">
                <i className={`bi ${icon}`} style={{fontSize:"50px"}}></i>
              </div>
              <h5 className="fw-semibold">{title}</h5>
              <p className="text-muted mb-0">{desc}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>
{/* ================= HOW IT WORKS ================= */}
<section id="recruiters" className="py-5 bg-light">
  <div className="container text-center">
    <span className="text-primary fw-semibold text-uppercase small">
      How It Works
    </span>
    <h2 className="fw-bold mb-4">
      Hiring made simple
    </h2>

    <div className="row g-4 mt-3">
      {[
        ["bi-pencil-square", "Post a Job", "Create a job post in minutes"],
        ["bi-cpu", "Relevant Matches", "Get smart candidate recommendations"],
        ["bi-people", "Hire Talent", "Connect & hire faster"],
      ].map(([icon, title, desc], i) => (
        <div className="col-md-4" key={i}>
          <div className="card h-100 border-0 shadow-sm p-4">
            <i className={`bi ${icon} fs-1 text-primary mb-3`}></i>
            <h5 className="fw-semibold">{title}</h5>
            <p className="text-muted">{desc}</p>
          </div>
        </div>
      ))}
    </div>

    <div className="mt-4">
      <a href="/login-recruiter" className="btn btn-primary btn-lg">
        Start Hiring →
      </a>
    </div>
  </div>
</section>


{/* ================= COMPANIES ================= */}
<section id="companies" className="py-5">
  <div className="container text-center">
    <span className="text-primary fw-semibold text-uppercase small">
      Trusted By
    </span>
    <h2 className="fw-bold mb-4">Top Companies Hiring</h2><br/>

    <div className="row g-4 justify-content-center">
      {[
  ["bi-google", "Google"],
  ["bi-amazon", "Amazon"],
  ["bi-building", "Infosys"],
  ["bi-microsoft", "Microsoft"],
].map(([icon, company], i) => (
        <div className="col-md-3 col-6" key={i}>
           <div className="company-card shadow p-3">
           <i className={`bi ${icon} fs-1 text-primary mb-4`}></i>
         <br/>
            {company}
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

{/* ================= TESTIMONIALS ================= */}
<section id="testimonials" className="py-5 bg-light">
  <div className="container text-center">
    <span className="text-primary fw-semibold text-uppercase small">
      Testimonials
    </span>
    <h2 className="fw-bold mb-4">What Users Say</h2>

    <div className="row g-4">
      {[
        ["I landed my first job within 15 days!", "Rahul Sharma", "Software Developer"],
        ["Best platform for hiring skilled professionals.", "Anita Verma", "HR Manager"],
      ].map(([text, name, role], i) => (
        <div className="col-md-6" key={i}>
          <div className="card h-100 border-0 shadow-sm p-4 testimonial-card">
            <p className="fst-italic">“{text}”</p>
            <strong>{name}</strong>
            <small className="text-muted d-block">{role}</small>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

{/* ================= CTA ================= */}
<section className="py-5 text-center cta-section  bg-primary text-white">
  <div className="container">
    <h2 className="fw-bold mb-3">
      Start your career or hiring journey today
    </h2>
    <p className="opacity-75 mb-4">
      Create your profile and unlock new opportunities
    </p>
    <a className="btn btn-light btn-lg fw-semibold">
      Get Started →
    </a>
  </div>
</section>


 <footer className="py-4 border-top bg-primary text-white">
  <div className="container text-center  bg-primary text-white fw-bold" >
    © 2026 CareerSkillCraft. All rights reserved.
  </div>
</footer>

      </main>
 
    </>
  );
}

