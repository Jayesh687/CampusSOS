import API from "./api";

// ================= CREATE SOS =================

export const createSOS = async (data) => {
  const response = await API.post("/sos", data);
  return response;
};

// ================= GET ALL SOS =================

export const getSOSHistory = async () => {
  const response = await API.get("/sos");
  return response.data;
};

// ================= UPDATE SOS STATUS =================

export const updateSOSStatus = async (id, status) => {
  const response = await API.put(`/sos/${id}`, { status });
  return response.data;
};

// ================= DELETE SOS =================

export const deleteSOS = async (id) => {
  const response = await API.delete(`/sos/${id}`);
  return response.data;
};

// ================= DASHBOARD STATS =================

export const getDashboardStats = async () => {
  const response = await API.get("/sos/dashboard");
  return response.data;
};