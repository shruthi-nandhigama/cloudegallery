const API_URL = "http://localhost:5000/api";

export const getImages = async (accessToken) => {
  const response = await fetch(`${API_URL}/images`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch images");
  }

  return data;
};

export const uploadImage = async (
  accessToken,
  title,
  description,
  file
) => {
  const formData = new FormData();

  formData.append("title", title);
  formData.append("description", description);
  formData.append("image", file);

  const response = await fetch(`${API_URL}/images`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    body: formData,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to upload image");
  }

  return data;
};