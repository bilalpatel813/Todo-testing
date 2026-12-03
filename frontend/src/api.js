// Change this to match your Django URL (router.register("tasks", todoAPI)).
// Keep the trailing slash: DRF routers require it.
const BASE = import.meta.env.VITE_API_URL || "/api/tasks/";

async function request(url, options = {}) {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.status === 204 ? null : res.json();
}

export const api = {
  // Handles both plain lists and DRF paginated responses ({ results: [...] })
  list: async () => {
    const data = await request(BASE);
    return Array.isArray(data) ? data : data.results ?? [];
  },
  create: (task) => request(BASE, { method: "POST", body: JSON.stringify(task) }),
  update: (id, patch) =>
    request(`${BASE}${id}/`, { method: "PATCH", body: JSON.stringify(patch) }),
  remove: (id) => request(`${BASE}${id}/`, { method: "DELETE" }),
};
