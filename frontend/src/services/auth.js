import api from "./api";

export const authService = {
  login: async (credentials) => {
    const response = await api.post("/auth/login", credentials);

    // Your backend returns only token, so we need to get user data separately
    const token = response.data.token;

    // Store token
    localStorage.setItem("token", token);

    // Since backend doesn't return user data in login, we need to fetch it
    // Or we can decode the token to get basic info
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      const userData = {
        userId: payload.userId,
        orgId: payload.orgId,
        role: payload.role,
        email: credentials.email, // We have email from login form
      };

      return {
        data: {
          token,
          user: userData,
        },
      };
    } catch (error) {
      console.error("Error decoding token:", error);
      return response; // Return original response
    }
  },

  register: async (userData) => {
    const response = await api.post("/auth/register", userData);

    // Your backend returns only token, so we need to create user data
    const token = response.data.token;

    // Store token
    localStorage.setItem("token", token);

    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      const userDataResponse = {
        name: userData.name,
        email: userData.email,
        userId: payload.userId,
        orgId: payload.orgId,
        role: payload.role,
      };

      return {
        data: {
          token,
          user: userDataResponse,
        },
      };
    } catch (error) {
      console.error("Error decoding token:", error);
      return response;
    }
  },
};
