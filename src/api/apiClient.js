const BASE_URL = import.meta.env.VITE_API_BASE_URL;

/**
 * Thin wrapper around fetch that:
 *  - Always sends cookies (credentials: 'include')
 *  - Sets Content-Type to JSON
 *  - Returns { ok, status, data } so callers never need to .json() themselves
 */
export async function apiFetch(path, options = {}) {
  console.log("ENV:", import.meta.env);
console.log("BASE_URL:", import.meta.env.VITE_API_BASE_URL);

 const headers = {
    ...options.headers,
  };

 if (options.body) {
    headers['Content-Type'] = 'application/json';
  }

  const response = await fetch(`${BASE_URL}${path}`, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  const data = await response.json().catch(() => ({}));
  return { ok: response.ok, status: response.status, data };
}

export default apiFetch;
