const BASE_URL = "http://localhost:8080/api";

/**
 * Generic API call
 * Automatically attaches JWT if present
 */
export async function api(endpoint, method = "GET", body = null) {
  const token = localStorage.getItem("token");

  const res = await fetch(BASE_URL + endpoint, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: body ? JSON.stringify(body) : null
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "API error");
  }

  return res.json();
}

/**
 * AUTH
 */
export async function register(user) {
  return api("/auth/register", "POST", user);
}


export async function login(credentials) {
  const res = await fetch(BASE_URL + "/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials)
  });

  if (!res.ok) {
    throw new Error("Invalid email or password");
  }

  const token = await res.text(); // backend returns JWT string
  localStorage.setItem("token", token);
  return token;
}


 
/**
 * JOBS
 */
export async function getJobs() {
  return api("/jobs");
}
/*
export async function createJob(job) {
  return api("/jobs", "POST", job);
}
*/
export function postJob(job) {
  return api("/jobs", "POST", job);
}


export async function updateJob(id, job) {
  const res = await fetch(`${BASE_URL}/jobs/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(job),
  });
  return res.json();
}

export async function deleteJob(id) {
  await fetch(`${BASE_URL}/jobs/${id}`, {
    method: "DELETE",
  });
}
/**
 * APPLICATIONS
 */
/*
export async function applyJob(application) {
  return api("/applications/apply", "POST", application);
}
*/
export const applyJob = async (payload) => {
  const res = await fetch(`${BASE_URL}/applications/apply`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "API error");
  }

  return res.json();
};


/**
 * ADMIN
 */
export async function getAdminDashboard() {
  const res = await fetch(BASE_URL + "/admindashboard", {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`
    }
  });

  if (!res.ok) {
    throw new Error("Unauthorized");
  }

  return res.text(); // backend returns String
}
