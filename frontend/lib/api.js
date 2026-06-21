import axios from "axios";
const DEFAULT_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
function resolveBase() {
  if (typeof window !== "undefined") {
    const saved = window.localStorage.getItem("donezo_api_url");
    if (saved) return saved;
  }
  return DEFAULT_BASE;
}
const client = axios.create({ headers: { "Content-Type": "application/json" } });
client.interceptors.request.use((config) => { config.baseURL = resolveBase(); return config; });
export const getApiBase = resolveBase;
export const TaskService = {
  async getAll() { const { data } = await client.get("/tasks"); return data; },
  async create(task) { const { data } = await client.post("/tasks", task); return data; },
  async update(id, patch) { const { data } = await client.put(`/tasks/${id}`, patch); return data; },
  async remove(id) { const { data } = await client.delete(`/tasks/${id}`); return data; },
};
export default TaskService;
