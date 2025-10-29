import { useEffect, useState } from "react";
import axios from "axios";


export default function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    clientName: "",
    companyName: "",
    position: "",
    jobDescription: "",
    jobLink: "",
    baseResume: "",
  });

  useEffect(() => {
    fetchJobs();
  }, []);

  async function fetchJobs() {
    setLoading(true);
    try {
      const res = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/jobcards`);
      setJobs(res.data);
    } catch (err) {
      console.error("Error fetching jobs:", err);
    } finally {
      setLoading(false);
    }
  }

  async function addJob(e) {
    e.preventDefault();
    try {
      await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/jobcards`, form);
      setForm({
        clientName: "",
        companyName: "",
        position: "",
        jobDescription: "",
        jobLink: "",
        baseResume: "",
      });
      fetchJobs();
    } catch (err) {
      console.error("Error adding job:", err);
    }
  }

  async function optimize(id) {
    try {
      await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/optimize/${id}`);
      fetchJobs();
    } catch (err) {
      console.error("Error optimizing:", err);
    }
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-wrapper">
        <h1 className="dashboard-title">
          🚀 Resume Optimizer Dashboard
        </h1>

        {/* Add Job Form */}
        <form onSubmit={addJob} className="job-form">
          <h2 className="form-title">
            <span className="form-icon">📝</span>
            Add New Job Card
          </h2>
          <div className="form-grid">
            {["clientName", "companyName", "position", "jobDescription", "jobLink"].map(
              (field) => (
                <div key={field} className="form-group">
                  <label className="form-label">
                    {field.replace(/([A-Z])/g, " $1")}
                  </label>
                  <input
                    className="form-input"
                    placeholder={`Enter ${field.replace(/([A-Z])/g, " $1")}`}
                    value={form[field]}
                    onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                    required={field !== "jobLink"}
                  />
                </div>
              )
            )}
          </div>
          <label className="form-label">
            Paste Base Resume Text
          </label>
          <textarea
            className="form-textarea"
            placeholder="Paste your base resume text here..."
            rows={6}
            value={form.baseResume}
            onChange={(e) => setForm({ ...form, baseResume: e.target.value })}
            required
          />
          <button type="submit" className="btn btn-primary">
            ➕ Add Job
          </button>
        </form>

        {/* Job List */}
        <div className="job-list-header">
          <h2 className="job-list-title">
            <span className="job-list-icon">📋</span>
            Job Cards
          </h2>
          <p className="job-list-subtitle">Manage and optimize your job applications</p>
        </div>

        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
          </div>
        ) : jobs.length === 0 ? (
          <div className="empty-state">
            <p className="empty-text">No jobs added yet. Add one above to get started! 🎯</p>
          </div>
        ) : (
          <div className="job-cards-container">
            {jobs.map((job) => (
              <div key={job.id} className="job-card">
                <div className="job-card-header">
                  <div className="job-card-info">
                    <h3 className="job-position">{job.position}</h3>
                    <p className="job-company">{job.companyName}</p>
                    <p className="job-description">{job.jobDescription}</p>
                  </div>
                  <span className={`status-badge ${job.status === "Optimized" ? "status-optimized" : "status-pending"}`}>
                    {job.status}
                  </span>
                </div>

                <div className="job-card-footer">
                  {job.status === "Optimized" ? (
                    <>
                      <p className="optimized-text">
                        ✅ Optimized on {new Date(job.optimizedOn).toLocaleString()}
                      </p>
                      <button
                        className="btn-link"
                        onClick={() => (window.location.href = `/job/${job.id}`)}
                      >
                        View Changes →
                      </button>
                    </>
                  ) : (
                    <button
                      className="btn btn-optimize"
                      onClick={() => optimize(job.id)}
                    >
                      ⚡ Optimize Resume
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}