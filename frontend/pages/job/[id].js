import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import axios from "axios";
import { diffWords } from "diff";


export default function JobDetail() {
  const router = useRouter();
  const { id } = router.query;
  const [job, setJob] = useState(null);
  const [diffHtml, setDiffHtml] = useState("");

  useEffect(() => {
    if (id) fetchJob();
  }, [id]);

  async function fetchJob() {
    try {
      const res = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/jobcards/${id}`);
      const jobData = res.data.job;
      setJob(jobData);

      if (jobData.baseResume && jobData.optimizedResume) {
        const diff = diffWords(jobData.baseResume, jobData.optimizedResume);
        const html = diff
          .map(p =>
            p.added
              ? `<ins>${p.value}</ins>`
              : p.removed
              ? `<del>${p.value}</del>`
              : p.value
          )
          .join("");
        setDiffHtml(html);
      }
    } catch (err) {
      console.error("Error fetching job:", err);
    }
  }

  if (!job) return <p className="loading">Loading job details...</p>;

  return (
    <div className="job-detail-container">
      <div className="job-header">
        <h1>
          {job.position} <span>@ {job.companyName}</span>
        </h1>
        <p className="status">
          Status: <b>{job.status}</b>
        </p>
        {job.changes && <p className="changes">📝 {job.changes}</p>}
      </div>

      {/* 🔹 Diff section */}
      <div className="diff-section">
        <h2>Resume Comparison</h2>
        <div
          className="diff-box"
          dangerouslySetInnerHTML={{ __html: diffHtml }}
        />
      </div>

      {/* 🔹 Original and Final Versions */}
      <div className="resumes-section">
        <div className="resume-box">
          <h3>📄 Original Resume (Before Optimization)</h3>
          <pre>{job.baseResume}</pre>
        </div>

        <div className="resume-box optimized">
          <h3>🚀 Optimized Resume (Final Version)</h3>
          <pre>{job.optimizedResume}</pre>
        </div>
      </div>
    </div>
  );
}
