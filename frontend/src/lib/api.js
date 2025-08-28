import { axiosInstance } from "./axios";

// ================== AUTH ==================
export const signup = async (signUpData) => {
  const response = await axiosInstance.post("/auth/signup", signUpData);
  return response.data;
};

export const login = async (loginData) => {
  const response = await axiosInstance.post("/auth/login", loginData);
  return response.data;
};

export const logout = async () => {
  const response = await axiosInstance.post("/auth/logout");
  return response.data;
};

export const getAuthUser = async () => {
  const token = localStorage.getItem("token");
  const response = await axiosInstance.get("/auth/me", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const completeOnboarding = async (userData) => {
  const response = await axiosInstance.post("/auth/onboarding", userData);
  return response.data;
};

// ================== USERS / FRIENDS ==================
export async function getUserFriends() {
  const response = await axiosInstance.get("/users/friends");
  return response.data;
}

export async function getRecommendUsers() {
  const response = await axiosInstance.get("/users");
  return response.data;
}

export async function getOutgoingFriendReqs() {
  // ✅ matches backend: /outgoing-friend-requests
  const response = await axiosInstance.get("/users/outgoing-friend-requests");
  return response.data;
}

export const sendFriendRequest = async (id) => {
  // ✅ matches backend: /friend-requests/:id
  const response = await axiosInstance.post(`/users/friend-requests/${id}`);
  return response.data;
};

export async function getFriendRequests() {
  // ✅ matches backend: GET /friend-requests
  const response = await axiosInstance.get("/users/friend-requests");
  return response.data;
}

export async function acceptFriendRequests(requestId) {
  // ✅ matches backend: PUT /friend-requests/:id/accept
  const response = await axiosInstance.put(
    `/users/friend-requests/${requestId}/accept`
  );
  return response.data;
}

export async function getStreamToken() {
  const response = await axiosInstance.get("/chat/token");
  return response.data;
}
