import api from "./api";

// Get all contacts
export const getContacts = async () => {
  const response = await api.get("/contacts");
  return response.data;
};

// Add a contact
export const addContact = async (contactData) => {
  const response = await api.post("/contacts", contactData);
  return response.data;
};

// Update a contact
export const updateContact = async (id, contactData) => {
  const response = await api.put(`/contacts/${id}`, contactData);
  return response.data;
};

// Delete a contact
export const deleteContact = async (id) => {
  const response = await api.delete(`/contacts/${id}`);
  return response.data;
};