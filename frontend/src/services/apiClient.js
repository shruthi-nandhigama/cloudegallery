const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
let refreshPromise;

export const apiUrl = API_URL;

export const refreshSession = () => {
  if (!refreshPromise) {
    refreshPromise = fetch(`${API_URL}/auth/refresh`, { method: "POST", credentials: "include" })
      .finally(() => { refreshPromise = null; });
  }
  return refreshPromise.then((response) => response.clone());
};

export const apiFetch = async (path, options = {}) => {
  const send = () => fetch(`${API_URL}${path}`, { ...options, credentials: "include" });
  let response = await send();
  if (response.status === 401) {
    const refresh = await refreshSession();
    if (!refresh.ok) {
      window.dispatchEvent(new Event("session-expired"));
      throw new Error("Session expired. Please sign in again.");
    }
    response = await send();
  }
  return response;
};
