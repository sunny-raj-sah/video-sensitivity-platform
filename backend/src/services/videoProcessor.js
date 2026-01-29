// const Video = require("../models/Video");
// const ffmpeg = require("fluent-ffmpeg");
// const { getIO } = require("../sockets/socket");

// /**
//  * Utility: Simulate delay for progress updates
//  * @param {number} ms - milliseconds
//  */
// const simulateDelay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// /**
//  * Extract video metadata using ffprobe (Promise-based)
//  * @param {string} filePath - Path to the video file
//  * @returns {Promise<Object>} metadata - { duration, width, height, codec }
//  */
// const extractMetadata = (filePath) => {
//   return new Promise((resolve, reject) => {
//     console.log("🔍 Extracting metadata from:", filePath);

//     ffmpeg.ffprobe(filePath, (err, metadata) => {
//       if (err) {
//         console.error("❌ FFprobe error:", err);
//         return reject(err);
//       }

//       const videoStream = metadata.streams.find(
//         (s) => s.codec_type === "video",
//       );

//       const result = {
//         duration: metadata.format.duration,
//         width: videoStream?.width || 0,
//         height: videoStream?.height || 0,
//         codec: videoStream?.codec_name || "unknown",
//       };

//       console.log("📊 Extracted metadata:", result);
//       resolve(result);
//     });
//   });
// };

// /**
//  * Main video processing pipeline
//  * Handles metadata extraction, simulated sensitivity analysis, and real-time progress
//  * @param {string} videoId - MongoDB video document ID
//  * @param {string} filePath - Path to the uploaded video file
//  */
// const processVideo = async (videoId, filePath) => {
//   const io = getIO();

//   try {
//     console.log("🟢 Processing started for video:", videoId);
//     console.log("📁 File path:", filePath);

//     // Check if file exists
//     if (!fs.existsSync(filePath)) {
//       throw new Error(`File not found: ${filePath}`);
//     }

//     // Step 1: Update status to 'processing'
//     await Video.findByIdAndUpdate(videoId, {
//       status: "processing",
//       updatedAt: new Date(),
//     });
//     console.log("📝 Updated status to 'processing'");

//     // Step 2: Emit 10% progress
//     io.emit("video:progress", { videoId, progress: 10 });
//     console.log("📡 Emitted 10% progress");
//     await simulateDelay(800);

//     // Step 3: Extract metadata
//     const metadata = await extractMetadata(filePath);

//     // Step 4: Emit 40% progress
//     io.emit("video:progress", { videoId, progress: 40 });
//     console.log("📡 Emitted 40% progress");
//     await simulateDelay(800);

//     // Step 5: Simulated content sensitivity check (70% safe)
//     const isSafe = Math.random() > 0.3;
//     console.log(`🎯 Sensitivity check: ${isSafe ? "SAFE" : "FLAGGED"}`);

//     // Step 6: Emit 70% progress
//     io.emit("video:progress", { videoId, progress: 70 });
//     console.log("📡 Emitted 70% progress");
//     await simulateDelay(1200);

//     // Step 7: Final update in MongoDB
//     const updateData = {
//       status: "processed",
//       sensitivity: isSafe ? "safe" : "flagged",
//       duration: metadata.duration,
//       width: metadata.width,
//       height: metadata.height,
//       codec: metadata.codec,
//       updatedAt: new Date(),
//     };

//     await Video.findByIdAndUpdate(videoId, updateData);
//     console.log("📝 Updated video with final data:", updateData);

//     // Step 8: Emit 100% progress & completion event
//     io.emit("video:progress", { videoId, progress: 100 });
//     io.emit("video:completed", {
//       videoId,
//       status: isSafe ? "safe" : "flagged",
//       message: "Video processing completed successfully",
//     });

//     console.log("✅ Processing completed for video:", videoId);
//   } catch (error) {
//     console.error("❌ Processing failed for video:", videoId, error);

//     // Update status as failed
//     await Video.findByIdAndUpdate(videoId, {
//       status: "failed",
//       error: error.message,
//       updatedAt: new Date(),
//     });

//     io.emit("video:failed", {
//       videoId,
//       error: error.message,
//     });

//     console.log("📝 Updated status to 'failed'");
//   }
// };

// module.exports = { processVideo };

const Video = require("../models/Video");
const ffmpeg = require("fluent-ffmpeg");
const { getIO } = require("../sockets/socket");
const fs = require("fs");
const path = require("path");

// Set the path to ffmpeg.exe explicitly
const ffmpegPath =
  "D:/software/ffmpeg-2026-01-26-git-fe0813d6e2-essentials_build/bin/ffmpeg.exe";
const ffprobePath =
  "D:/software/ffmpeg-2026-01-26-git-fe0813d6e2-essentials_build/bin/ffprobe.exe";

// Set the paths for fluent-ffmpeg
if (fs.existsSync(ffmpegPath)) {
  ffmpeg.setFfmpegPath(ffmpegPath);
  console.log("✅ Using FFmpeg at:", ffmpegPath);
} else {
  console.error("❌ FFmpeg not found at:", ffmpegPath);
}

if (fs.existsSync(ffprobePath)) {
  ffmpeg.setFfprobePath(ffprobePath);
  console.log("✅ Using FFprobe at:", ffprobePath);
} else {
  console.error("❌ FFprobe not found at:", ffprobePath);
}

/**
 * Utility: Simulate delay for progress updates
 */
const simulateDelay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Extract video metadata using ffprobe
 */
const extractMetadata = (filePath) => {
  return new Promise((resolve, reject) => {
    console.log("🔍 Extracting metadata from:", filePath);

    // Check if file exists
    if (!fs.existsSync(filePath)) {
      return reject(new Error(`File not found: ${filePath}`));
    }

    ffmpeg.ffprobe(filePath, (err, metadata) => {
      if (err) {
        console.error("❌ FFprobe error:", err);
        return reject(err);
      }

      const videoStream = metadata.streams.find(
        (s) => s.codec_type === "video",
      );

      const result = {
        duration: metadata.format.duration || 0,
        width: videoStream?.width || 0,
        height: videoStream?.height || 0,
        codec: videoStream?.codec_name || "unknown",
        size: metadata.format.size || 0,
      };

      console.log("📊 Extracted metadata:", result);
      resolve(result);
    });
  });
};

/**
 * Main video processing pipeline
 */
const processVideo = async (videoId, filePath) => {
  const io = getIO();

  try {
    console.log("🟢 Processing started for video:", videoId);
    console.log("📁 File path:", filePath);

    // Check if file exists
    if (!fs.existsSync(filePath)) {
      throw new Error(`File not found: ${filePath}`);
    }

    // Step 1: Update status to 'processing'
    await Video.findByIdAndUpdate(videoId, {
      status: "processing",
      updatedAt: new Date(),
    });
    console.log("📝 Updated status to 'processing'");

    // Step 2: Emit 10% progress
    io.emit("video:progress", { videoId, progress: 10 });
    console.log("📡 Emitted 10% progress");
    await simulateDelay(1000);

    // Step 3: Extract metadata
    const metadata = await extractMetadata(filePath);

    // Step 4: Emit 40% progress
    io.emit("video:progress", { videoId, progress: 40 });
    console.log("📡 Emitted 40% progress");
    await simulateDelay(1000);

    // Step 5: Simulated content sensitivity check
    const isSafe = Math.random() > 0.3;
    console.log(`🎯 Sensitivity check: ${isSafe ? "SAFE" : "FLAGGED"}`);

    // Step 6: Emit 70% progress
    io.emit("video:progress", { videoId, progress: 70 });
    console.log("📡 Emitted 70% progress");
    await simulateDelay(1000);

    // Step 7: Final update in MongoDB
    const updateData = {
      status: "processed",
      sensitivity: isSafe ? "safe" : "flagged",
      duration: metadata.duration,
      width: metadata.width,
      height: metadata.height,
      codec: metadata.codec,
      size: metadata.size,
      updatedAt: new Date(),
    };

    await Video.findByIdAndUpdate(videoId, updateData);
    console.log("📝 Updated video with final data");

    // Step 8: Emit completion
    io.emit("video:progress", { videoId, progress: 100 });
    io.emit("video:completed", {
      videoId,
      status: isSafe ? "safe" : "flagged",
      message: "Video processing completed successfully",
    });

    console.log("✅ Processing completed for video:", videoId);
  } catch (error) {
    console.error("❌ Processing failed for video:", videoId, error);

    // Update status as failed
    await Video.findByIdAndUpdate(videoId, {
      status: "failed",
      error: error.message,
      updatedAt: new Date(),
    });

    io.emit("video:failed", {
      videoId,
      error: error.message,
    });

    console.log("📝 Updated status to 'failed'");
  }
};

module.exports = { processVideo };
