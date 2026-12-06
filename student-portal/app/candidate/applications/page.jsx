"use client";
import { useEffect, useState } from "react";
import { api } from "../../services/api";

export default function Applications() {
  const [apps, setApps] = useState([]);

  useEffect(() => {
    api("/applications/my").then(setApps);
  }, []);

  return (
    <div>
      <h2>My Applications</h2>
      {apps.map(a => <p key={a.id}>{a.job.title} - {a.status}</p>)}
    </div>
  );
}
