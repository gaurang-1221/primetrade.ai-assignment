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
    <div className="relative min-h-screen flex items-center justify-center py-12 px-4 md:px-6 overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 gradient-bg-primary opacity-90"></div>
      
      {/* Decorative blobs */}
      <div className="decorative-blob decorative-blob-1"></div>
      <div className="decorative-blob decorative-blob-2"></div>

      <div className="relative z-10 max-w-6xl w-full animate-fadeIn flex flex-col items-center space-y-8">
        {/* Header Section */}
        <div className="text-center w-full space-y-3">
          <div className="inline-block mb-2">
            <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full p-4 shadow-2xl animate-float">
              <span className="text-4xl">✨</span>
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold gradient-text-primary tracking-tight leading-tight">
            Your Tasks
          </h1>
          <p className="text-gray-700 text-lg md:text-xl font-medium max-w-2xl mx-auto">
            Stay organized and productive. Manage your daily tasks with ease.
          </p>
        </div>

        {/* Stats Cards */}
        {!loading && totalCount > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl mx-auto">
            <div className="glass-effect rounded-3xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-1 border border-white/20">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider">Total Tasks</p>
                  <p className="text-5xl font-black gradient-text-primary leading-none">{totalCount}</p>
                  <p className="text-sm text-gray-400 mt-1">Active tasks</p>
                </div>
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl transform rotate-6 hover:rotate-12 transition-transform">
                  <span className="text-4xl">📋</span>
                </div>
              </div>
            </div>
            <div className="glass-effect rounded-3xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-1 border border-white/20">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider">Completed</p>
                  <p className="text-5xl font-black text-green-600 leading-none">{completedCount}</p>
                  <p className="text-sm text-gray-400 mt-1">
                    {totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0}% done
                  </p>
                </div>
                <div className="w-20 h-20 bg-gradient-to-br from-green-500 via-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-xl transform -rotate-6 hover:-rotate-12 transition-transform">
                  <span className="text-4xl">✅</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Add Task Section */}
        <div className="glass-effect rounded-3xl shadow-2xl p-6 md:p-8 w-full max-w-4xl mx-auto border border-white/20">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity blur-xl"></div>
              <input
                className="input-glow relative w-full border-2 border-gray-200 p-5 pr-16 rounded-3xl shadow-lg focus:outline-none transition-all text-lg bg-white/95 backdrop-blur-sm text-gray-800 placeholder-gray-400 font-medium focus:border-indigo-400 focus:shadow-xl"
                placeholder="What needs to be done today?"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={adding}
                aria-label="Task input"
              />
              <span className="absolute right-6 top-1/2 transform -translate-y-1/2 text-gray-400 text-2xl group-hover:text-indigo-500 transition-colors">
                ✏️
              </span>
            </div>
            <button
              onClick={addTask}
              disabled={adding || !newTask.trim()}
              className="button-gradient text-white px-8 py-5 rounded-3xl shadow-2xl transition-all disabled:opacity-50 disabled:cursor-not-allowed font-bold text-lg transform hover:scale-105 active:scale-95 hover:shadow-3xl whitespace-nowrap min-w-[140px]"
            >
              {adding ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Adding...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <span className="text-xl">➕</span> Add Task
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Tasks List */}
        {loading ? (
          <div className="flex flex-col justify-center items-center py-16 w-full">
            <div className="relative">
              <div className="animate-spin rounded-full h-20 w-20 border-4 border-indigo-200 border-t-indigo-600 mb-6"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full animate-pulse"></div>
              </div>
            </div>
            <p className="text-gray-600 text-lg font-medium mt-4">Loading your tasks...</p>
            <p className="text-gray-400 text-sm mt-2">Please wait a moment</p>
          </div>
        ) : tasks.length === 0 ? (
          <div className="text-center py-16 glass-effect rounded-3xl shadow-2xl w-full max-w-2xl mx-auto border border-white/20">
            <div className="text-8xl mb-6 animate-float">📝</div>
            <h3 className="text-4xl font-extrabold gradient-text-primary mb-4">No tasks yet</h3>
            <p className="text-gray-600 text-lg mb-8 font-medium max-w-md mx-auto">
              Start by adding your first task above and watch your productivity soar!
            </p>
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full px-8 py-4 shadow-lg hover:shadow-xl transition-shadow">
              <span className="text-2xl">✨</span>
              <span className="text-sm font-bold gradient-text-primary">Get organized today</span>
            </div>
          </div>
        ) : (
          <div className="space-y-3 w-full max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-4 px-2">
              <h2 className="text-xl font-bold text-gray-700">Your Task List</h2>
              <span className="text-sm text-gray-500 font-medium">
                {completedCount} of {totalCount} completed
              </span>
            </div>
            {tasks.map((task, index) => (
              <div
                key={task._id}
                className={`glass-effect rounded-2xl shadow-lg hover:shadow-2xl p-6 transition-all duration-300 animate-slideIn border ${
                  task.completed 
                    ? 'border-green-200/50 bg-green-50/30' 
                    : 'border-white/20 hover:border-indigo-200/50'
                }`}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex justify-between items-center gap-4">
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    <button
                      onClick={() => toggleTask(task._id, task.completed)}
                      className={`w-7 h-7 rounded-full border-2 flex items-center justify-center flex-shrink-0 cursor-pointer transition-all transform hover:scale-110 ${
                        task.completed
                          ? "bg-gradient-to-br from-green-500 to-emerald-600 border-green-500 shadow-lg"
                          : "border-gray-300 hover:border-indigo-400 bg-white hover:bg-indigo-50"
                      }`}
                      aria-label={task.completed ? "Mark as incomplete" : "Mark as complete"}
                    >
                      {task.completed && (
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </button>
                    <span
                      className={`text-lg flex-1 truncate ${
                        task.completed
                          ? "line-through text-gray-400 italic"
                          : "font-semibold text-gray-800"
                      }`}
                    >
                      {task.title}
                    </span>
                  </div>

                  <div className="flex gap-2 flex-shrink-0">
                    <button
                      onClick={() => toggleTask(task._id, task.completed)}
                      className={`px-5 py-2.5 rounded-xl font-semibold text-sm transition-all transform hover:scale-105 active:scale-95 shadow-md hover:shadow-lg ${
                        task.completed
                          ? "bg-gradient-to-r from-yellow-400 to-orange-400 text-white hover:from-yellow-500 hover:to-orange-500"
                          : "bg-gradient-to-r from-green-400 to-emerald-500 text-white hover:from-green-500 hover:to-emerald-600"
                      }`}
                      aria-label={task.completed ? "Mark as incomplete" : "Mark as complete"}
                    >
                      {task.completed ? (
                        <span className="flex items-center gap-1.5">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                          </svg>
                          Undo
                        </span>
                      ) : (
                        <span className="flex items-center gap-1.5">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          Complete
                        </span>
                      )}
                    </button>

                    <button
                      onClick={() => deleteTask(task._id)}
                      className="bg-gradient-to-r from-red-400 to-pink-500 text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:from-red-500 hover:to-pink-600 transition-all transform hover:scale-105 active:scale-95 shadow-md hover:shadow-lg flex items-center gap-1.5"
                      aria-label="Delete task"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                      Delete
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
