"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
 import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import "@fortawesome/fontawesome-free/css/all.min.css";

import { useRouter } from "next/navigation";

const BASE_URL = "http://localhost:8080/api";

export default function JobDetail() {
    const { data: session, status } = useSession();
  
  const { id } = useParams();

  const [job, setJob] = useState(null);
  const [form, setForm] = useState({ candidateId: "", resumeUrl: "", coverLetter: "" });
  const [message, setMessage] = useState("");
  const router = useRouter();


  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  //  FETCH CANDIDATE PROFILE 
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

  
  useEffect(() => {
    fetch(`${BASE_URL}/jobs`)
      .then(res => res.json())
      .then(data => {
        const jobFound = data.find(j => j.id ===   parseInt(id));
        setJob(jobFound);
      });
  }, [id]);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  
  const handleFileChange = e => {
    setForm({ ...form, resumeFile: e.target.files[0] });
  };

const handleSubmit = async (e) => {
    e.preventDefault();


     const uploadData = new FormData();
      uploadData.append("resume", form.resumeFile);

      const uploadRes = await fetch("/api/upload", {
        method: "POST",
        body: uploadData
      });

      if (!uploadRes.ok) {
        const err = await uploadRes.json();
        alert(err.error || "File upload failed");
        return;
      }
      
      const uploadJson = await uploadRes.json(); // read body once

/*      alert(uploadJson.fileUrl);           

alert(form.resumeUrl);
*/

alert(typeof uploadJson.fileUrl);    
alert(typeof form.resumeUrl);      

     const payload = {
      jobId: form.jobId || 1,
      candidateId: form.candidateId || 1,
      resumeUrl:  uploadJson.fileUrl || "dummy_resume.pdf",
      coverLetter: form.coverLetter || "Dummy cover letter",
      status: "APPLIED"
    };

    try {
      const res = await fetch("http://localhost:8080/api/applications/apply", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      console.log("Saved:", data);
      alert("Application submitted");
    } catch (err) {
      console.error(err);
      alert("Error submitting application");
    }
  };
if (!job) return <div>Loading...</div>;

if (status === "loading" || loading) {
  return <div className="p-4">Loading profile...</div>;
}

if (!profile) {
  return <div className="p-4 text-danger">Profile not loaded</div>;
}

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
      className=" flex items-center gap-3 px-4 py-3 rounded-lg text-gray-800 hover:bg-blue-100 transition-colors font-semibold shadow-sm list-group-item text-black list-group-item-action py-3 mb-3 flex items-center gap-2"
      onClick={() => router.push("/user/dashboard")}
    >
      <i className="fw-bold fas fa-home"></i> &nbsp; Overview
    </button>

    <button
      className=" flex items-center gap-3 px-4 py-3 rounded-lg text-gray-800 hover:bg-blue-100 transition-colors font-semibold shadow-sm list-group-item list-group-item-action active fw-bold  py-3 mb-3 flex items-center gap-2"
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

    {/* Main Content */}
<main className="flex-fill p-6 bg-gray-50" style={{ marginLeft: "260px" }}>
  <div className="mb-4 bg-white p-2">
    <a
      href="/user/jobs"
      className="inline-block text-blue-600 btn btn-primary hover:underline font-medium mb-2" style={{ float: "right" }}
    >
      &larr; Go Back
    </a>
    <h2 className="text-3xl font-bold text-gray-800">Job : {job.title}</h2>
    <p className="text-gray-600 mt-1">Description : {job.description}</p>
    <p className="text-sm text-gray-500 mt-1">
      Company: <span className="font-medium">{job.companyName}</span>   <br/>
     Location :  <span className="font-medium"> {job.location}</span>
    </p>
  </div>

  <div className="bg-white shadow-lg rounded-lg p-6 ">
    <h2 className="text-2xl font-semibold text-gray-800 mb-4">
      Apply for this job
    </h2>

    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {/* Candidate ID (read-only) */}

     <div className="row">
      <div className="col">
      <div>
        <label className="block text-gray-700 font-medium mb-1">
          Candidate ID
        </label>
        <input
          type="number"
          name="candidateId"
           
          value={form.candidateId}
          onChange={handleChange}
           required
          className="w-full border border-gray-300 p-3 rounded-md bg-gray-100 text-gray-800"
        />
      </div>
<br/>
      {/* Resume Upload */}
      <div>
        <label className="block text-gray-700 font-medium mb-1">
          Upload Resume (PDF)
        </label>
        <input
          type="file"
          accept="application/pdf"
          onChange={handleFileChange}
          required
          className="w-full border border-gray-300 p-3 rounded-md"
        />
      </div>

</div>

<div className="col">
      {/* Cover Letter */}
      <div>
        <label className="block text-gray-700 font-medium mb-1">
          Cover Letter
        </label>
        <textarea
          name="coverLetter"
          placeholder="Write your cover letter here..."
          value={form.coverLetter}
          onChange={handleChange}
          rows={5}
          className="w-full border border-gray-300 p-3 rounded-md resize-none"
        />
      </div>
   </div>   
</div>
      {/* Submit Button */}
      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 transition-colors text-white font-semibold p-3 rounded-md shadow"
      >
        Submit Application
      </button>
    </form>

    {/* Success/Error Message */}
    {message && (
      <p className="mt-4 text-green-600 font-medium">
        {message}
      </p>
    )}
  </div>
</main>

    </div>
  );
}




/*
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

const BASE_URL = "http://localhost:8080/api";

export default function JobDetail() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [form, setForm] = useState({ candidateId: "", resumeUrl: "", coverLetter: "" });
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch(`${BASE_URL}/jobs`)
      .then(res => res.json())
      .then(data => {
        const jobFound = data.find(j => j.id === parseInt(id));
        setJob(jobFound);
      });
  }, [id]);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = e => {
    setForm({ ...form, resumeFile: e.target.files[0] });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!form.candidateId || !form.resumeFile) {
      alert("Candidate ID and resume PDF are required");
      return;
    }

    try {
      // 1️⃣ Upload PDF to Next.js local server
      const uploadData = new FormData();
      uploadData.append("resume", form.resumeFile);

      const uploadRes = await fetch("/api/upload", {
        method: "POST",
        body: uploadData
      });

      if (!uploadRes.ok) {
        const err = await uploadRes.json();
        alert(err.error || "File upload failed");
        return;
      }
      
      const uploadJson = await uploadRes.json(); // read body once
console.log(uploadJson.fileUrl);           

// Send application to Spring Boot
const payload = {
  job: { id: job.id },
  candidate: { id: parseInt(form.candidateId) },
  resumeUrl: uploadJson.fileUrl,          
  coverLetter: form.coverLetter.trim() === "" ? null : form.coverLetter
};

      
      const res = await fetch(`${BASE_URL}/applications/apply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        setMessage("Failed to submit application.");
      } else {
        setMessage("Application submitted successfully!");
      }
    } catch (err) {
      console.error(err);
      setMessage("Failed to submit application.");
    }
  };

  if (!job) return <div>Loading...</div>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">{job.title}</h1>
      <p>{job.description}</p>
      <p className="text-sm text-gray-500">{job.company_name} - {job.location}</p>

      <h2 className="text-xl mt-4 mb-2">Apply for this job</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2 max-w-md" encType="multipart/form-data">
        <input
          type="number"
          name="candidateId"
          placeholder="Candidate ID"
          value={form.candidateId}
          onChange={handleChange}
          required
          className="border p-2 rounded"
        />
        <input
          type="file"
          accept="application/pdf"
          onChange={handleFileChange}
           required
          className="border p-2 rounded"
        />
        <textarea
          name="coverLetter"
          placeholder="Cover Letter"
          value={form.coverLetter}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">
          Submit
        </button>
      </form>
      {message && <p className="mt-2 text-green-600">{message}</p>}
    </div>
  );
}
*/