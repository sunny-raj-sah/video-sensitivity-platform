import api from "./api";

export const videoService = {
  getVideos: () => api.get("/videos"),

  uploadVideo: (formData, onUploadProgress) =>
    api.post("/videos/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
      onUploadProgress,
    }),

  streamVideo: (videoId) =>
    api.get(`/videos/${videoId}/stream`, {
      responseType: "blob",
    }),

  // Get single video by ID
  getVideoById: (videoId) => api.get(`/videos/${videoId}`),

  // Add other endpoints as needed
  updateVideo: (videoId, data) => api.put(`/videos/${videoId}`, data),

  deleteVideo: (videoId) => api.delete(`/videos/${videoId}`),

  // For admin/editor roles
  getAllVideos: () => api.get("/admin/videos"),

  updateVideoStatus: (videoId, status) =>
    api.patch(`/admin/videos/${videoId}/status`, { status }),
  // Stream video - returns URL for video element
  getStreamUrl: (videoId) => {
    const token = localStorage.getItem("token");
    return `http://localhost:5000/api/videos/${videoId}/stream`;
  },
};
