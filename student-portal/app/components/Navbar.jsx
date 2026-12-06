import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg fixed-top bg-white border-bottom">
      <div className="container">
        {/* Logo */}
        <Link
          href="/"
          className="navbar-brand fw-bold d-flex align-items-center gap-2"
        >
          <span className="bg-primary text-white rounded px-2">💼</span>
          CareerSkillCraft
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Nav Links */}
        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav ms-auto gap-lg-3 align-items-lg-center">
            <li className="nav-item">
              <Link href="/jobs" className="nav-link">
                Jobs
              </Link>
            </li>

            <li className="nav-item">
              <Link href="/recruiter/post-job" className="nav-link">
                Post Job
              </Link>
            </li>

            <li className="nav-item">
              <Link href="/candidate/applications" className="nav-link">
                Applications
              </Link>
            </li>

            <li className="nav-item">
              <Link href="/admindashboard" className="nav-link">
                Admin
              </Link>
            </li>

            {/* Auth Buttons */}
            <li className="nav-item ms-lg-3">
              <Link href="/login" className="btn btn-outline-primary me-2">
                Login
              </Link>
              <Link href="/register" className="btn btn-primary">
                Register
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
