const fs = require("fs");
const path = require("path");
const Video = require("../models/Video");
const { processVideo } = require("../services/videoProcessor");

// const uploadVideo = async (req, res) => {
//   try {
//     if (!req.file) {
//       return res.status(400).json({ message: "No video uploaded" });
//     }

//     const video = await Video.create({
//       title: req.file.originalname,
//       filename: req.file.filename,
//       filePath: req.file.path,
//       uploadedBy: req.user.userId,
//       orgId: req.user.orgId,
//       status: "uploaded",
//       sensitivity: "unknown",
//     });

//     // 🔥 IMPORTANT: Start processing in background
//     processVideo(video._id, req.file.path);

//     return res.status(201).json({
//       message: "Video uploaded successfully",
//       video,
//     });
//   } catch (error) {
//     console.error("Upload error:", error);
//     res.status(500).json({ message: "Upload failed" });
//   }
// };

// Stream video endpoint
const streamVideo = async (req, res) => {
  try {
    const videoId = req.params.id;
    const userId = req.user.userId;
    const orgId = req.user.orgId;

    console.log("Stream request:", { videoId, userId, orgId });

    // Find video and check access
    const video = await Video.findById(videoId);
    if (!video) {
      console.log("Video not found:", videoId);
      return res.status(404).json({ message: "Video not found" });
    }

    console.log(
      "Found video:",
      video._id,
      "Org:",
      video.orgId,
      "User org:",
      orgId,
    );

    // Check access - allow if same org or admin
    if (video.orgId.toString() !== orgId && req.user.role !== "admin") {
      console.log("Access denied for video:", videoId);
      return res.status(403).json({ message: "Access denied" });
    }

    // Only allow streaming if video is processed
    if (video.status !== "processed") {
      return res.status(400).json({
        message:
          "Video is still processing. Please wait until processing completes.",
      });
    }

    const videoPath = path.resolve(video.filePath);
    console.log("Video path:", videoPath);

    // Check if file exists
    if (!fs.existsSync(videoPath)) {
      console.log("Video file not found at path:", videoPath);
      return res
        .status(404)
        .json({ message: "Video file not found on server" });
    }

    const stat = fs.statSync(videoPath);
    const fileSize = stat.size;
    const range = req.headers.range;

    console.log("Stream details:", { fileSize, hasRange: !!range });

    // Set proper headers for video streaming
    if (!range) {
      // Send full file if no range requested
      const head = {
        "Content-Length": fileSize,
        "Content-Type": "video/mp4",
        "Accept-Ranges": "bytes",
        "Cache-Control": "no-cache",
      };

      console.log("Sending full file, headers:", head);
      res.writeHead(200, head);
      fs.createReadStream(videoPath).pipe(res);
    } else {
      // Parse range header
      const parts = range.replace(/bytes=/, "").split("-");
      const start = parseInt(parts[0], 10);
      const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
      const chunkSize = end - start + 1;

      console.log("Range request:", { start, end, chunkSize });

      // Validate range
      if (start >= fileSize || end >= fileSize) {
        res.writeHead(416, {
          "Content-Range": `bytes */${fileSize}`,
        });
        return res.end();
      }

      const file = fs.createReadStream(videoPath, { start, end });
      const head = {
        "Content-Range": `bytes ${start}-${end}/${fileSize}`,
        "Accept-Ranges": "bytes",
        "Content-Length": chunkSize,
        "Content-Type": "video/mp4",
        "Cache-Control": "no-cache",
      };

      console.log("Sending range, headers:", head);
      res.writeHead(206, head);
      file.pipe(res);
    }
  } catch (err) {
    console.error("Stream error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};
// Add these functions to your existing videoController.js

// Get all videos for the current user's organization
const getVideos = async (req, res) => {
  try {
    const videos = await Video.find({ orgId: req.user.orgId })
      .sort({ createdAt: -1 })
      .populate("uploadedBy", "name email");

    res.json({ videos });
  } catch (error) {
    console.error("Get videos error:", error);
    res.status(500).json({ message: "Failed to fetch videos" });
  }
};

// Get single video by ID
const getVideoById = async (req, res) => {
  try {
    const videoId = req.params.id;
    const video = await Video.findById(videoId).populate(
      "uploadedBy",
      "name email",
    );

    if (!video) {
      return res.status(404).json({ message: "Video not found" });
    }

    // Check if user has access to this video
    if (
      video.orgId.toString() !== req.user.orgId &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ message: "Access denied" });
    }

    res.json({ video });
  } catch (error) {
    console.error("Get video error:", error);
    res.status(500).json({ message: "Failed to fetch video" });
  }
};

const uploadVideo = async (req, res) => {
  try {
    console.log("📤 Upload request received");
    console.log("User:", req.user);
    console.log("File:", req.file);

    if (!req.file) {
      return res.status(400).json({ message: "No video uploaded" });
    }

    const video = await Video.create({
      title: req.file.originalname,
      filename: req.file.filename,
      filePath: req.file.path,
      uploadedBy: req.user.userId,
      orgId: req.user.orgId,
      status: "uploaded", // Start with 'uploaded'
      sensitivity: "unknown",
    });

    console.log("✅ Video document created:", video._id);

    // 🔥 Start processing in background
    console.log("🚀 Starting video processing for:", video._id);
    processVideo(video._id, req.file.path);

    return res.status(201).json({
      message: "Video uploaded successfully",
      video,
    });
  } catch (error) {
    console.error("❌ Upload error:", error);
    res.status(500).json({ message: "Upload failed" });
  }
};
module.exports = { getVideoById, getVideos, uploadVideo, streamVideo };
