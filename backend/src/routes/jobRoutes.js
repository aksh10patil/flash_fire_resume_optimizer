import express from "express";
import JobCard from "../models/JobCard.js";

const router = express.Router();

// 🟢 List all job cards
router.get("/", async (req, res) => {
  try {
    const jobs = await JobCard.findAll();
    res.json(jobs);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// 🟢 Create a new job card
router.post("/", async (req, res) => {
  try {
    const job = await JobCard.create(req.body);
    res.json(job);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// 🟢 Get a single job card by ID
router.get("/:id", async (req, res) => {
  try {
    const job = await JobCard.findByPk(req.params.id);
    if (!job) return res.status(404).json({ error: "Not found" });
    res.json({ job }); // ✅ send as { job: {...} } so frontend works
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});


// 🟢 Update a job card
router.put("/:id", async (req, res) => {
  try {
    const [updated] = await JobCard.update(req.body, {
      where: { id: req.params.id },
    });
    if (!updated) return res.status(404).json({ error: "Not found" });

    const job = await JobCard.findByPk(req.params.id);
    res.json(job);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// 🟢 Delete a job card
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await JobCard.destroy({ where: { id: req.params.id } });
    if (!deleted) return res.status(404).json({ error: "Not found" });
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

export default router;
