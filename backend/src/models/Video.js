const mongoose = require("mongoose");

const videoSchema = new mongoose.Schema(
  {
    title: String,
    filename: String,
    filePath: String,

    status: {
      type: String,
      enum: ["uploaded", "processing", "processed", "failed"],
      default: "uploaded",
    },

    sensitivity: {
      type: String,
      enum: ["safe", "flagged", "unknown"],
      default: "unknown",
    },

    // 🔥 NEW METADATA FIELDS
    duration: Number, // seconds
    width: Number,
    height: Number,
    codec: String,

    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    orgId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Video", videoSchema);
