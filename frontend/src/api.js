const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';

async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json'
    },
    ...options
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.message || 'Request failed');
  }

  return payload;
}

export async function login(form) {
  return request('/api/login', {
    method: 'POST',
    body: JSON.stringify(form)
  });
}

export async function fetchDashboard(role) {
  return request(`/api/dashboard?role=${encodeURIComponent(role)}`);
}

export async function checkStatus() {
  return request('/api/status');
}
