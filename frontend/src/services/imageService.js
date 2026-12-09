import { apiFetch } from "./apiClient";

export const getImages = async () => {
  const response = await apiFetch(`/images`, {
    method: "GET",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch images");
  }

  return data;
};

export const uploadImage = async (
  title,
  description,
  file
) => {
  const formData = new FormData();

  formData.append("title", title);
  formData.append("description", description);
  formData.append("image", file);

  const response = await apiFetch(`/images`, {
    method: "POST",
    body: formData,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to upload image");
  }

  return data;
};

export const updateImage = async (id, title, description, file) => {
  const body = new FormData();
  body.append("title", title);
  body.append("description", description);
  if (file) body.append("image", file);
  const response = await apiFetch(`/images/${id}`, {
    method: "PUT", body,
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Failed to update photo");
  return data;
};

export const deleteImage = async (id) => {
  const response = await apiFetch(`/images/${id}`, {
    method: "DELETE",
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Failed to delete photo");
  return data;
};

export const shareImage = async (id) => {
  const response = await apiFetch(`/images/${id}/share`);
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Failed to create share link");
  return data;
};
