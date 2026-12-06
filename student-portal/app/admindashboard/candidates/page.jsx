"use client";

import { useEffect, useState } from "react";
import { api } from "../../services/api";

export default function CandidatesPage() {
  const [candidates, setCandidates] = useState([]);

  useEffect(() => {
    api("/admin/users?role=CANDIDATE", "GET").then(setCandidates);
  }, []);

  return (
    <>
      <h3 className="fw-bold mb-3">Candidates</h3>

      <table className="table table-bordered">
        <thead className="table-light">
          <tr>
            <th>ID</th><th>Name</th><th>Email</th>
          </tr>
        </thead>
        <tbody>
          {candidates.map(c => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.name}</td>
              <td>{c.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
