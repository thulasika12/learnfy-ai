import axios from "axios";

export const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

const api = axios.create({
  baseURL: BASE_URL,
});

// Attach JWT token to every request if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("learnfy_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Global 401 handling — log the user out if the token is invalid/expired
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("learnfy_token");
      localStorage.removeItem("learnfy_user");
      if (!window.location.pathname.startsWith("/login")) {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

// ---------------------------------------------------------------------------
// Auth
// ---------------------------------------------------------------------------
export const registerUser = (data) => api.post("/auth/register", data);
export const loginUser = (data) => api.post("/auth/login", data);
export const forgotPassword = (data) => api.post("/auth/forgot-password", data);
export const resetPassword = (data) => api.post("/auth/reset-password", data);
export const refreshToken = (data) => api.post("/auth/refresh", data);
export const logoutUser = (data) => api.post("/auth/logout", data);
export const changePassword = (data) => api.post("/auth/change-password", data);

// ---------------------------------------------------------------------------
// Users
// ---------------------------------------------------------------------------
export const getProfile = () => api.get("/users/profile");
export const updateProfile = (data) => api.put("/users/profile", data);
export const uploadAvatar = (formData) => api.post("/users/profile/avatar", formData);
export const deleteAccount = (data) => api.delete("/users/account", { data });

// ---------------------------------------------------------------------------
// Notes
// ---------------------------------------------------------------------------
export const getNotes = (params) => api.get("/notes/", { params });
export const getNote = (id) => api.get(`/notes/${id}`);
export const uploadNote = (formData) => api.post("/notes/", formData);
export const deleteNote = (id) => api.delete(`/notes/${id}`);
export const toggleLike = (id) => api.post(`/notes/${id}/like`);
export const toggleBookmark = (id) => api.post(`/notes/${id}/bookmark`);

// ---------------------------------------------------------------------------
// Comments
// ---------------------------------------------------------------------------
export const getComments = (noteId) => api.get(`/comments/${noteId}`);
export const postComment = (data) => api.post("/comments/", data);

// ---------------------------------------------------------------------------
// Study Groups
// ---------------------------------------------------------------------------
export const getGroups = () => api.get("/groups/");
export const createGroup = (data) => api.post("/groups/create", data);
export const joinGroup = (id) => api.post(`/groups/${id}/join`);
export const getDiscussions = (groupId) => api.get(`/groups/${groupId}/discussions`);
export const postDiscussion = (groupId, data) => api.post(`/groups/${groupId}/discussions`, data);

// ---------------------------------------------------------------------------
// AI
// ---------------------------------------------------------------------------
export const aiChat = (data) => api.post("/ai/chat", data);
export const aiSummarize = (data) => api.post("/ai/summarize", data);
export const aiGenerateQuiz = (data) => api.post("/ai/generate-quiz", data);
export const aiStudyPlan = (data) => api.post("/ai/study-plan", data);
export const getChatHistory = (params) => api.get("/chat/history", { params });

// ---------------------------------------------------------------------------
// Admin
// ---------------------------------------------------------------------------
export const getAllUsers = () => api.get("/admin/users");
export const deleteUser = (id) => api.delete(`/admin/users/${id}`);
export const verifyTeacher = (id) => api.put(`/admin/users/${id}/verify-teacher`);
export const deactivateUser = (id) => api.put(`/admin/users/${id}/deactivate`);
export const getReportedNotes = () => api.get("/admin/notes/reported");
export const getStatistics = () => api.get("/admin/statistics");

export default api;
