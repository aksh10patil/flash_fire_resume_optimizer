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
    const res = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/jobcards/${id}`);
    const jobData = res.data.job;
    setJob(jobData);
    if (jobData.baseResume && jobData.optimizedResume) {
      const diff = diffWords(jobData.baseResume, jobData.optimizedResume);
      const html = diff.map(p =>
        p.added
          ? `<ins style="background:#dfd">${p.value}</ins>`
          : p.removed
          ? `<del style="background:#fdd">${p.value}</del>`
          : p.value
      ).join("");
      setDiffHtml(html);
    }
  }

  if (!job) return <p>Loading...</p>;

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-xl font-bold mb-2">{job.position} @ {job.companyName}</h1>
      <p>Status: {job.status}</p>
      <p className="text-sm text-gray-600 mb-4">{job.changes}</p>
      <div className="border p-4" dangerouslySetInnerHTML={{ __html: diffHtml }} />
    </div>
  );
}
