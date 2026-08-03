import API from "./api";

export const getAdminDashboard = async () => {
  const response = await API.get("/admin/dashboard");
  return response.data;
};

export const getRecentSOS = async () => {
  const response = await API.get("/admin/recent-sos");
  return response.data;
};

export const resolveSOS = async (id) => {
  const response = await API.put(`/admin/resolve/${id}`);
  return response.data;
};

export const getSOSLocations = async () => {
  const response = await API.get("/admin/sos-locations");
  return response.data;
};

export const toggleUserStatus = async (id) => {
  const res = await API.put(`/admin/toggle-user/${id}`);
  return res.data;
};

export const deleteUser = async (id) => {
  const res = await API.delete(`/admin/delete-user/${id}`);
  return res.data;
};