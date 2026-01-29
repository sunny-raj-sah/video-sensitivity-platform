// backend/src/routes/videoRoutes.js
const express = require("express");
const protect = require("../middlewares/authMiddleware");
const requireRole = require("../middlewares/roleMiddleware");
const upload = require("../config/multer");
const {
  uploadVideo,
  streamVideo,
  getVideos,
  getVideoById,
} = require("../controllers/videoController");

const router = express.Router();

// Upload endpoint
router.post(
  "/upload",
  protect,
  requireRole(["admin", "editor"]),
  upload.single("video"),
  uploadVideo,
);

// Get all videos for current organization
router.get("/", protect, requireRole(["admin", "editor", "viewer"]), getVideos);

// Get single video by ID
router.get(
  "/:id",
  protect,
  requireRole(["admin", "editor", "viewer"]),
  getVideoById,
);
// Streaming endpoint
router.get(
  "/:id/stream",
  protect, // JWT auth
  requireRole(["admin", "editor", "viewer"]), // Any role can view
  streamVideo,
);

// DEBUG ONLY - Force process a video
router.post(
  "/:id/process",
  protect,
  requireRole(["admin"]),
  async (req, res) => {
    try {
      const videoId = req.params.id;
      const video = await Video.findById(videoId);

      if (!video) {
        return res.status(404).json({ message: "Video not found" });
      }

      // Start processing
      const { processVideo } = require("../services/videoProcessor");
      processVideo(videoId, video.filePath);

      res.json({
        success: true,
        message: "Processing triggered manually",
      });
    } catch (error) {
      console.error("Manual process error:", error);
      res.status(500).json({ message: "Failed to trigger processing" });
    }
  },
);
module.exports = router;
