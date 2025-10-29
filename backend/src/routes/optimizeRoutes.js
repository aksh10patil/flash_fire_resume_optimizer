import express from "express";
import JobCard from "../models/JobCard.js";
import { optimizeWithGemini } from "../services/ai.js";
import { diffWords } from "diff";

const router = express.Router();

// Optimize resume for a job
router.post("/:id", async (req, res) => {
  try {
    const job = await JobCard.findByPk(req.params.id);
    if (!job) return res.status(404).json({ error: "Job not found" });

    const { baseResume, jobDescription } = job;

    // Call Gemini
    const aiOutput = await optimizeWithGemini(baseResume, jobDescription);
    const { optimizedText, summary } = aiOutput;

    // Compare base vs optimized
    const d = diffWords(baseResume || "", optimizedText || "");
    const additions = d.filter(p => p.added).map(p => p.value).join(" ");
    const changesSummary = summary || `Added: ${additions.slice(0, 300)}...`;

    // Update job
    job.optimizedResume = optimizedText;
    job.changes = changesSummary;
    job.status = "Optimized";
    job.optimizedOn = new Date();
    await job.save();

    res.json({ ok: true, job });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

export default router;
