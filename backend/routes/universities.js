const express = require("express");
const router = express.Router();
const University = require("../models/university");
router.get("/", async (req, res) => {
    try {
        const universities = await University.find().sort({ createdAt: -1 });
        res.json({ success: true, data: universities });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});
router.post("/", async (req, res) => {
    try {
        const university = await University.create({
            name: req.body.name
        });
        res.status(201).json({ success: true, data: university });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
});
router.put("/:id", async (req, res) => {
    try {
        const university = await University.findByIdAndUpdate(
            req.params.id,
            { name: req.body.name },
            { new: true, runValidators: true }
        );

        if (!university) {
            return res.status(404).json({ success: false, message: "University not found" });
        }

        res.json({ success: true, data: university });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
});
router.delete("/:id", async (req, res) => {
    try {
        const university = await University.findByIdAndDelete(req.params.id);

        if (!university) {
            return res.status(404).json({ success: false, message: "University not found" });
        }

        res.json({ success: true, message: "University deleted", data: university });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
});

module.exports = router;