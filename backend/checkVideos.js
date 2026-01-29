require("dotenv").config();
const mongoose = require("mongoose");
const Video = require("./src/models/Video");

const checkVideos = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    const videos = await Video.find({}).sort({ createdAt: -1 });

    console.log("\n📊 VIDEO STATUS REPORT");
    console.log("=====================");
    console.log(`Total videos: ${videos.length}`);

    videos.forEach((video, index) => {
      console.log(`\n${index + 1}. ${video.filename}`);
      console.log(`   ID: ${video._id}`);
      console.log(`   Status: ${video.status}`);
      console.log(`   Sensitivity: ${video.sensitivity}`);
      console.log(`   Created: ${video.createdAt}`);
      console.log(`   Updated: ${video.updatedAt}`);

      if (video.status === "processing") {
        console.log(`   ⚠️  STUCK IN PROCESSING`);
      }
    });

    // Count by status
    const byStatus = videos.reduce((acc, video) => {
      acc[video.status] = (acc[video.status] || 0) + 1;
      return acc;
    }, {});

    console.log("\n📈 STATUS SUMMARY:");
    Object.entries(byStatus).forEach(([status, count]) => {
      console.log(`   ${status}: ${count}`);
    });

    await mongoose.disconnect();
    console.log("\n✅ Disconnected from MongoDB");
  } catch (error) {
    console.error("❌ Error:", error);
  }
};

checkVideos();
