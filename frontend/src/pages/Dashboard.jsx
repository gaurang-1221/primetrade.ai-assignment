import React, { useContext, useEffect, useState } from "react";
import axios from "../utils/axios";
import { AuthContext } from "../context/AuthContext";

export default function Dashboard() {
  const { token } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  const fetchTasks = async () => {
    const res = await axios.get("/tasks", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setTasks(res.data);
  };

  const addTask = async () => {
    if (!newTask.trim()) return;
    await axios.post(
      "/tasks",
      { title: newTask },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setNewTask("");
    fetchTasks();
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="p-6 max-w-3xl mx-auto">

      <h1 className="text-4xl font-bold text-center mb-8 text-blue-600">
        Your Tasks
      </h1>

      <div className="flex gap-3 mb-6">
        <input
          className="border p-3 flex-1 rounded-lg shadow focus:ring-2 focus:ring-blue-500"
          placeholder="Add a new task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button
          onClick={addTask}
          className="bg-blue-600 text-white px-5 rounded-lg hover:bg-blue-700 shadow"
        >
          Add
        </button>
      </div>

      <div className="space-y-4">
        {tasks.map((task) => (
          <div
            key={task._id}
            className="flex justify-between items-center bg-white p-4 rounded-xl shadow"
          >
            <span
              className={`text-lg ${
                task.completed ? "line-through text-gray-400" : "font-medium"
              }`}
            >
              {task.title}
            </span>

            <div className="flex gap-3">
              <button
                onClick={() =>
                  axios
                    .put(
                      `/tasks/${task._id}`,
                      { completed: !task.completed },
                      { headers: { Authorization: `Bearer ${token}` } }
                    )
                    .then(fetchTasks)
                }
                className="bg-green-500 text-white px-4 py-1 rounded-lg hover:bg-green-600 shadow"
              >
                Toggle
              </button>

              <button
                onClick={() =>
                  axios
                    .delete(`/tasks/${task._id}`, {
                      headers: { Authorization: `Bearer ${token}` },
                    })
                    .then(fetchTasks)
                }
                className="bg-red-500 text-white px-4 py-1 rounded-lg hover:bg-red-600 shadow"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
