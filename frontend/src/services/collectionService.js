import { apiFetch } from "./apiClient";

const request = async (path = "", options = {}) => {
  const response = await apiFetch(`/collections${path}`, {
    ...options,
    headers: options.body ? { "Content-Type": "application/json" } : {},
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Collection request failed");
  return data.data;
};

export const getCollections = () => request();
export const createCollection = (name) => request("", { method: "POST", body: JSON.stringify({ name }) });
export const setCollectionPhoto = (id, imageId, add) => request(`/${id}/images/${imageId}`, { method: "PUT", body: JSON.stringify({ add }) });
export const deleteCollection = (id) => request(`/${id}`, { method: "DELETE" });
