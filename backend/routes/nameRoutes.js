const express = require("express");
const router = express.Router();
const Name = require("../models/Name");

// CREATE
router.post("/", async (req, res) => {
  try {
    const newName = new Name({ name: req.body.name });
    await newName.save();
    res.json({ message: "Saved to DB", data: newName });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ
router.get("/", async (req, res) => {
  try {
    const names = await Name.find();
    res.json(names);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE
router.put("/:id", async (req, res) => {
  try {
    const updated = await Name.findByIdAndUpdate(
      req.params.id,
      { name: req.body.name },
      { new: true }
    );
    res.json({ message: "Updated in DB", data: updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    await Name.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted from DB" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
