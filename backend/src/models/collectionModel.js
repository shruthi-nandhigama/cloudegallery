const mongoose = require("mongoose");

const collectionSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  imageIds: [{ type: mongoose.Schema.Types.ObjectId, ref: "Image" }],
}, { timestamps: true });

module.exports = mongoose.model("Collection", collectionSchema);
