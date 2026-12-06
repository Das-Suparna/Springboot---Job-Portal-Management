import Link from "next/link";

export default function JobCard({ job }) {
  return (
    <div className="card">
      <h3>{job.title}</h3>
      <p>{job.location}</p>
      <Link href={`/jobs/${job.id}`}>View</Link>
    </div>
  );
}
