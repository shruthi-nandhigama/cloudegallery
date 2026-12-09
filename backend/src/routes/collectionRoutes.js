const express = require("express");
const mongoose = require("mongoose");
const protect = require("../middleware/authMiddleware");
const Collection = require("../models/collectionModel");
const Image = require("../models/imageModel");

const router = express.Router();
router.use(protect);

router.get("/", async (req, res) => {
  try {
    const collections = await Collection.find({ userId: req.user.userId }).sort({ createdAt: -1 });
    res.json({ success: true, data: collections });
  } catch { res.status(500).json({ message: "Could not load collections" }); }
});

router.post("/", async (req, res) => {
  const name = typeof req.body.name === "string" ? req.body.name.trim() : "";
  if (!name || name.length > 100) return res.status(400).json({ message: "Enter a collection name of up to 100 characters" });
  try {
    const collection = await Collection.create({ name, userId: req.user.userId });
    res.status(201).json({ success: true, data: collection });
  } catch { res.status(500).json({ message: "Could not create collection" }); }
});

router.put("/:id/images/:imageId", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id) || !mongoose.isValidObjectId(req.params.imageId)) return res.status(400).json({ message: "Invalid identifier" });
  if (typeof req.body.add !== "boolean") return res.status(400).json({ message: "Invalid action" });
  try {
    const image = await Image.findOne({ _id: req.params.imageId, userId: req.user.userId });
    if (!image) return res.status(404).json({ message: "Photo not found" });
    const update = req.body.add ? { $addToSet: { imageIds: image._id } } : { $pull: { imageIds: image._id } };
    const collection = await Collection.findOneAndUpdate({ _id: req.params.id, userId: req.user.userId }, update, { new: true });
    if (!collection) return res.status(404).json({ message: "Collection not found" });
    res.json({ success: true, data: collection });
  } catch { res.status(500).json({ message: "Could not update collection" }); }
});

router.delete("/:id", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid identifier" });
  try {
    const collection = await Collection.findOneAndDelete({ _id: req.params.id, userId: req.user.userId });
    if (!collection) return res.status(404).json({ message: "Collection not found" });
    res.json({ success: true });
  } catch { res.status(500).json({ message: "Could not delete collection" }); }
});

module.exports = router;
