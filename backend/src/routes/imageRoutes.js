const express = require("express");

const {
  createImage,
  getImages,
  getImage,
  updateImage,
  deleteImage,
} = require("../controllers/imageController");

const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const router = express.Router();
router.post("/", protect, upload.single("image"), createImage);

router.get("/", protect, getImages);

router.get("/:id", protect, getImage);

router.put("/:id", protect, updateImage);

router.delete("/:id", protect, deleteImage);

module.exports = router;
