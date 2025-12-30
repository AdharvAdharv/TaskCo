import Task from "../models/Task.js";

// 📝 Create Task
export const createTask = async (req, res) => {
  try{
  const { title, description, priority, dueDate } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }

  const task = await Task.create({
    user: req.user._id,
    title,
    description,
    priority,
    dueDate,
  });

  res.status(201).json(task);
} catch {
  res.status(500).send("Internal Server Error");
}
};

// 📄 Get All Tasks (User specific)
export const getTasks = async (req, res) => {
  try{
  const tasks = await Task.find({ user: req.user._id }).sort({
    createdAt: -1,
  });

  res.json(tasks);
} catch {
  res.status(500).send("Internal Server Error");
}
};

// ✏️ Update Task
export const updateTask = async (req, res) => {
  try{
  const task = await Task.findById(req.params.id);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  if (task.user.toString() !== req.user._id.toString()) {
    return res.status(401).json({ message: "Not authorized" });
  }

  task.title = req.body.title || task.title;
  task.description = req.body.description || task.description;
  task.priority = req.body.priority || task.priority;
  task.dueDate = req.body.dueDate || task.dueDate;
  task.isCompleted =
    req.body.isCompleted !== undefined
      ? req.body.isCompleted
      : task.isCompleted;

  const updatedTask = await task.save();
  res.json(updatedTask);
} catch {
  res.status(500).send("Internal Server Error");
}
};

// 🗑️ Delete Task
export const deleteTask = async (req, res) => {
  try{
  const task = await Task.findById(req.params.id);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  if (task.user.toString() !== req.user._id.toString()) {
    return res.status(401).json({ message: "Not authorized" });
  }

  await task.deleteOne();
  res.json({ message: "Task removed" });
} catch {
  res.status(500).send("Internal Server Error");
}
};
