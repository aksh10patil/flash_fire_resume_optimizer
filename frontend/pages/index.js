import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [jobs, setJobs] = useState([]);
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
    const res = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/jobcards`);
    setJobs(res.data);
  }

  async function addJob(e) {
    e.preventDefault();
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
  }

  async function optimize(id) {
    await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/optimize/${id}`);
    fetchJobs();
  }

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Resume Optimizer Dashboard</h1>

      <form onSubmit={addJob} className="mb-8 border p-4 rounded">
        <h2 className="font-semibold text-lg mb-2">Add Job Card</h2>
        {["clientName", "companyName", "position", "jobDescription", "jobLink"].map((field) => (
          <input
            key={field}
            className="border p-2 mb-2 w-full"
            placeholder={field.replace(/([A-Z])/g, " $1")}
            value={form[field]}
            onChange={(e) => setForm({ ...form, [field]: e.target.value })}
            required={field !== "jobLink"}
          />
        ))}
        <textarea
          className="border p-2 mb-2 w-full"
          placeholder="Paste Base Resume Text"
          rows={6}
          value={form.baseResume}
          onChange={(e) => setForm({ ...form, baseResume: e.target.value })}
          required
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Add Job
        </button>
      </form>

      <h2 className="text-xl font-semibold mb-4">Job Cards</h2>
      {jobs.map((job) => (
        <div key={job.id} className="border p-4 rounded mb-4">
          <h3 className="font-semibold text-lg">{job.position}</h3>
          <p>{job.companyName}</p>
          <p className="text-gray-600 text-sm">{job.jobDescription}</p>
          <p>Status: <b>{job.status}</b></p>
          {job.status === "Optimized" && (
            <div className="mt-2">
              <p className="text-green-700 text-sm">✅ Optimized on {new Date(job.optimizedOn).toLocaleString()}</p>
              <button
                className="underline text-blue-600"
                onClick={() => window.location.href = `/job/${job.id}`}
              >
                View Changes
              </button>
            </div>
          )}
          {job.status === "Pending Optimization" && (
            <button
              className="bg-green-600 text-white px-3 py-1 rounded mt-2"
              onClick={() => optimize(job.id)}
            >
              Optimize Resume
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
