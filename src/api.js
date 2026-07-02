const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8080/api/v1';

export async function apiRequest(path, { method = 'GET', body, headers = {} } = {}, token) {
  const init = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...headers
    }
  };

  if (body !== undefined) {
    init.body = JSON.stringify(body);
  }

  if (token) {
    init.headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, init);

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || response.statusText);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}
