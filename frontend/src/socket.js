import { io } from "socket.io-client";

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || "http://localhost:5000";

export const socket = io(SOCKET_URL, {
  reconnection: true,
  reconnectionAttempts: 5,
  reconnectionDelay: 1000,
  autoConnect: false, // Don't auto-connect, we'll connect after auth
});

// Initialize socket connection after authentication
export const initializeSocket = () => {
  const token = localStorage.getItem("token");

  if (token && !socket.connected) {
    socket.auth = { token };
    socket.connect();
  }

  return socket;
};

// Connection events
socket.on("connect", () => {
  console.log("✅ Socket connected:", socket.id);

  // Authenticate with token
  const token = localStorage.getItem("token");
  if (token) {
    socket.emit("authenticate", { token });
  }
});

socket.on("disconnect", (reason) => {
  console.log("🔴 Socket disconnected:", reason);
});

socket.on("connect_error", (error) => {
  console.error("❌ Socket connection error:", error);

  // Try to reconnect if token exists
  const token = localStorage.getItem("token");
  if (token) {
    setTimeout(() => {
      socket.connect();
    }, 1000);
  }
});

socket.on("authenticated", () => {
  console.log("✅ Socket authenticated");
});

socket.on("unauthorized", (error) => {
  console.error("❌ Socket unauthorized:", error);

  // Clear invalid token
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  // Redirect to login
  if (window.location.pathname !== "/login") {
    window.location.href = "/login";
  }
});

export const joinVideoRoom = (videoId) => {
  if (socket.connected) {
    socket.emit("join:video", videoId);
  }
};

export const leaveVideoRoom = (videoId) => {
  if (socket.connected) {
    socket.emit("leave:video", videoId);
  }
};

// Initialize socket if token exists
const token = localStorage.getItem("token");
if (token) {
  initializeSocket();
}

export default socket;
