import React, { useContext, useEffect, useState } from "react";
import axios from "../utils/axios";
import { AuthContext } from "../context/AuthContext";

export default function Dashboard() {
  const { token } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await axios.get("/tasks", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(res.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    } finally {
      setLoading(false);
    }
  };

  const addTask = async () => {
    if (!newTask.trim() || adding) return;
    try {
      setAdding(true);
      await axios.post(
        "/tasks",
        { title: newTask },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNewTask("");
      fetchTasks();
    } catch (error) {
      console.error("Error adding task:", error);
    } finally {
      setAdding(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      addTask();
    }
  };

  const toggleTask = async (taskId, currentStatus) => {
    try {
      await axios.put(
        `/tasks/${taskId}`,
        { completed: !currentStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchTasks();
    } catch (error) {
      console.error("Error toggling task:", error);
    }
  };

  const deleteTask = async (taskId) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }
    try {
      await axios.delete(`/tasks/${taskId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchTasks();
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const completedCount = tasks.filter((t) => t.completed).length;
  const totalCount = tasks.length;

  return (
    <div className="relative min-h-screen flex items-center justify-center py-8 px-4 md:px-6 overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 gradient-bg-primary opacity-90"></div>
      
      {/* Decorative blobs */}
      <div className="decorative-blob decorative-blob-1"></div>
      <div className="decorative-blob decorative-blob-2"></div>

      <div className="relative z-10 max-w-5xl w-full animate-fadeIn flex flex-col items-center">
        {/* Header Section */}
        <div className="text-center mb-8 w-full">
          <h1 className="text-5xl md:text-6xl font-extrabold gradient-text-primary mb-3 tracking-tight">
            Your Tasks
          </h1>
          <p className="text-gray-700 text-lg md:text-xl font-medium">Stay organized and productive</p>
        </div>

        {/* Stats Cards */}
        {!loading && totalCount > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 w-full max-w-2xl mx-auto">
            <div className="glass-effect rounded-2xl p-6 shadow-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-bold uppercase tracking-wide">Total Tasks</p>
                  <p className="text-4xl font-extrabold gradient-text-primary mt-2">{totalCount}</p>
                </div>
                <div className="w-14 h-14 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-3xl">📋</span>
                </div>
              </div>
            </div>
            <div className="glass-effect rounded-2xl p-6 shadow-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-bold uppercase tracking-wide">Completed</p>
                  <p className="text-4xl font-extrabold text-green-600 mt-2">{completedCount}</p>
                </div>
                <div className="w-14 h-14 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-3xl">✅</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Add Task Section */}
        <div className="glass-effect rounded-2xl shadow-2xl p-6 md:p-8 mb-8 w-full max-w-3xl mx-auto">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <input
                className="input-glow w-full border-2 border-gray-300 p-4 pr-14 rounded-2xl shadow-lg focus:outline-none transition-all text-lg bg-white/90 backdrop-blur-sm text-gray-800 placeholder-gray-400 font-medium"
                placeholder="What needs to be done?"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={adding}
                aria-label="Task input"
              />
              <span className="absolute right-5 top-1/2 transform -translate-y-1/2 text-gray-500 text-2xl">
                ✏️
              </span>
            </div>
            <button
              onClick={addTask}
              disabled={adding || !newTask.trim()}
              className="button-gradient text-white px-8 py-4 rounded-2xl shadow-2xl transition-all disabled:opacity-50 disabled:cursor-not-allowed font-bold text-lg transform hover:scale-105 active:scale-95"
            >
              {adding ? (
                <span className="flex items-center gap-2">
                  <span className="animate-spin">⏳</span> Adding...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <span>➕</span> Add Task
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Tasks List */}
        {loading ? (
          <div className="flex flex-col justify-center items-center py-12 w-full">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent mb-4"></div>
            <p className="text-gray-500 text-lg">Loading your tasks...</p>
          </div>
        ) : tasks.length === 0 ? (
          <div className="text-center py-12 glass-effect rounded-2xl shadow-2xl w-full max-w-2xl mx-auto">
            <div className="text-7xl mb-5 animate-float">📝</div>
            <h3 className="text-3xl font-extrabold gradient-text-primary mb-3">No tasks yet</h3>
            <p className="text-gray-600 text-lg mb-6 font-medium">Start by adding your first task above!</p>
            <div className="inline-block bg-gradient-to-r from-blue-100 to-purple-100 rounded-full px-8 py-3 shadow-lg">
              <span className="text-sm font-bold gradient-text-primary">✨ Get organized today</span>
            </div>
          </div>
        ) : (
          <div className="space-y-4 w-full max-w-3xl mx-auto">
            {tasks.map((task, index) => (
              <div
                key={task._id}
                className="glass-effect rounded-2xl shadow-xl hover:shadow-2xl p-5 transition-all duration-300 animate-slideIn"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex justify-between items-center gap-4">
                  <div className="flex items-center gap-4 flex-1">
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 cursor-pointer transition-all ${
                        task.completed
                          ? "bg-green-500 border-green-500"
                          : "border-gray-300 hover:border-blue-500"
                      }`}
                      onClick={() => toggleTask(task._id, task.completed)}
                    >
                      {task.completed && <span className="text-white text-xs">✓</span>}
                    </div>
                    <span
                      className={`text-lg flex-1 ${
                        task.completed
                          ? "line-through text-gray-400"
                          : "font-semibold text-gray-800"
                      }`}
                    >
                      {task.title}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => toggleTask(task._id, task.completed)}
                      className={`px-4 py-2 rounded-lg font-medium transition-all transform hover:scale-105 active:scale-95 ${
                        task.completed
                          ? "bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
                          : "bg-green-100 text-green-700 hover:bg-green-200"
                      }`}
                      aria-label={task.completed ? "Mark as incomplete" : "Mark as complete"}
                    >
                      {task.completed ? "↩️ Undo" : "✓ Complete"}
                    </button>

                    <button
                      onClick={() => deleteTask(task._id)}
                      className="bg-red-100 text-red-700 px-4 py-2 rounded-lg font-medium hover:bg-red-200 transition-all transform hover:scale-105 active:scale-95"
                      aria-label="Delete task"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
