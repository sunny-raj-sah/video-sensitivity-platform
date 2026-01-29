require("dotenv").config();
const mongoose = require("mongoose");
const Video = require("./src/models/Video");

const fixStuckVideos = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // Find videos stuck in processing for more than 5 minutes
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);

    const stuckVideos = await Video.find({
      status: "processing",
      updatedAt: { $lt: fiveMinutesAgo },
    });

    console.log(`Found ${stuckVideos.length} stuck videos`);

    // Mark them as failed
    for (const video of stuckVideos) {
      console.log(`Fixing video: ${video._id} - ${video.filename}`);
      await Video.findByIdAndUpdate(video._id, {
        status: "failed",
        error: "Processing timed out",
        updatedAt: new Date(),
      });
    }

    console.log("✅ Fixed stuck videos");

    await mongoose.disconnect();
  } catch (error) {
    console.error("❌ Error:", error);
  }
};

fixStuckVideos();
