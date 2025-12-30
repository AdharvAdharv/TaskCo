import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Context/AuthContext";
import { ThemeContext } from "../Context/ThemeContext";
import { getTasks, createTask, updateTask, deleteTask } from "../services/taskService";
import { toast } from "react-toastify";

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const { theme, toggleTheme } = useContext(ThemeContext);

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load tasks");
    }
  };
  
  const handleAddTask = async (e) => {
    e.preventDefault();
  
    if (!title.trim()) {
      toast.error("Enter heading");
      return;
    }
  
    try {
      const newTask = await createTask({ title });
      setTasks(prev => [newTask, ...prev]);
      setTitle("");
      toast.success("Task added");
    } catch (error) {
      console.error(error);
      toast.error("Failed to add task");
    }
  };
  

  const toggleComplete = async (task) => {
    try {
      const updated = await updateTask(task._id, {
        isCompleted: !task.isCompleted,
      });
  
      setTasks(prev =>
        prev.map(t => (t._id === task._id ? updated : t))
      );
    } catch (error) {
      console.error(error);
      toast.error("Failed to update task");
    }
  };
  

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      setTasks(prev => prev.filter(t => t._id !== id));
      toast.success("Task deleted");
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete task");
    }
  };
  

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white p-6">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Welcome, {user?.name} 👋</h1>

        <div className="flex gap-3">
          <button
            onClick={toggleTheme}
            className="px-4 py-2 rounded-lg border bg-gray-100 dark:bg-gray-800"
          >
            {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
          </button>

          <button
            onClick={logout}
            className="bg-red-600 text-white px-4 py-2 rounded-lg"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Add Task */}
      <form onSubmit={handleAddTask} className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="New task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="flex-1 px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800"
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
          Add
        </button>
      </form>

      {/* Task List */}
      <div className="space-y-3">
        {tasks.length === 0 && (
          <p className="text-gray-400">No tasks yet.</p>
        )}

        {tasks.map(task => (
          <div
            key={task._id}
            className="flex justify-between items-center bg-gray-100 dark:bg-gray-900 p-4 rounded-xl"
          >
            <span
              onClick={() => toggleComplete(task)}
              className={`cursor-pointer ${
                task.isCompleted ? "line-through text-gray-400" : ""
              }`}
            >
              {task.title}
            </span>

            <button
              onClick={() => handleDelete(task._id)}
              className="text-red-500"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
