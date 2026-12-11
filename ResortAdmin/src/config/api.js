export const BASE_URL = "https://resortproject-rx20.onrender.com";

export const getAuthHeaders = () => {
  const token = localStorage.getItem("adminToken");
  return token ? { Authorization: `Bearer ${token}` } : {};
};
