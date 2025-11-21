// frontend/src/pages/tasks.jsx
import React, { useEffect, useState } from "react";
import api from "../api";
import { useToast } from "../components/Toast";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const { error, success } = useToast();

  const load = async () => {
    setLoading(true);
    setErrorMsg("");
    try {
      const res = await api.get("/api/tasks");
      setTasks(res.data ?? []);
    } catch (err) {
      console.error(err);
      const msg = err?.response?.data?.message || "Failed to load tasks. Check backend /api/tasks";
      setErrorMsg(msg);
      error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      setErrorMsg("No token found — login first.");
      return;
    }
    load();
  }, []);

  async function handleCreate(e) {
    e.preventDefault();
    if (!text.trim()) return;
    try {
      const res = await api.post("/api/tasks", { text });
      const newTask = res.data;
      setTasks(prev => [newTask, ...prev]);
      setText("");
      success("Task added");
    } catch (err) {
      console.error(err);
      const msg = err?.response?.data?.message || "Could not create task.";
      setErrorMsg(msg);
      error(msg);
    }
  }

  async function handleDelete(id) {
    try {
      await api.delete(`/api/tasks/${id}`);
      setTasks(prev => prev.filter(t => t._id !== id && t.id !== id));
      success("Deleted");
    } catch (err) {
      console.error(err);
      const msg = err?.response?.data?.message || "Could not delete task.";
      setErrorMsg(msg);
      error(msg);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Tasks</h2>
        </div>

        <div className="bg-white p-6 rounded-lg shadow mb-6">
          <form onSubmit={handleCreate} className="flex gap-3">
            <input
              value={text}
              onChange={e => setText(e.target.value)}
              className="flex-1 border rounded px-4 py-2"
              placeholder="New task description"
            />
            <button className="px-4 py-2 bg-indigo-600 text-white rounded">Add</button>
          </form>
          {errorMsg && <div className="text-red-600 mt-2">{errorMsg}</div>}
        </div>

        <div className="space-y-4">
          {loading ? (
            <div className="animate-pulse space-y-2">
              <div className="h-6 bg-slate-200 rounded" />
              <div className="h-6 bg-slate-200 rounded w-4/5" />
            </div>
          ) : tasks.length === 0 ? (
            <div className="bg-white p-6 rounded-lg shadow text-slate-600">No tasks yet — add one above.</div>
          ) : (
            tasks.map(task => (
              <div key={task._id ?? task.id} className="bg-white p-4 rounded-lg shadow flex justify-between items-center">
                <div>
                  <div className="font-medium">{task.text ?? task.title ?? "(no text)"}</div>
                  <div className="text-sm text-slate-500">{task.createdAt ? new Date(task.createdAt).toLocaleString() : ""}</div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => handleDelete(task._id ?? task.id)} className="text-sm px-3 py-1 bg-red-600 text-white rounded">
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
