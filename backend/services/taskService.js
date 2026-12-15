const mongoose = require("mongoose");
const Task = require("../models/Task");
const { AppError } = require("../middleware/errorHandler");

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const assertValidObjectId = (id) => {
    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new AppError("Invalid task ID format", 400);
    }
};

const buildTaskFilter = ({ search, status } = {}) => {
    const filter = {};

    if (typeof search === "string" && search.trim().length > 0) {
        const pattern = new RegExp(escapeRegex(search.trim()), "i");
        filter.$or = [{ title: pattern }, { description: pattern }];
    }

    if (status === "completed") {
        filter.completed = true;
    } else if (status === "pending") {
        filter.completed = false;
    } else if (status !== undefined && status !== "" && status !== "all") {
        throw new AppError("Invalid status filter. Use 'all', 'completed', or 'pending'", 400);
    }

    return filter;
};

const createTask = async ({ title, description, completed }) => {
    if (completed !== undefined && typeof completed !== "boolean") {
        throw new AppError("Completed status must be a boolean", 400);
    }

    const task = await Task.create({
        title,
        description,
        completed: completed ?? false,
    });

    return task;
};

const getAllTasks = async (query = {}) => {
    const filter = buildTaskFilter(query);
    return Task.find(filter).sort({ createdAt: -1 });
};

const searchTasks = async (queryText, status) => {
    const trimmed = typeof queryText === "string" ? queryText.trim() : "";
    if (!trimmed) {
        throw new AppError("Search query parameter is required", 400);
    }

    return getAllTasks({ search: trimmed, status });
};

const getTaskById = async (id) => {
    assertValidObjectId(id);

    const task = await Task.findById(id);
    if (!task) {
        throw new AppError("Task not found", 404);
    }

    return task;
};

const updateTask = async (id, payload = {}) => {
    assertValidObjectId(id);

    const updates = {};
    if (Object.prototype.hasOwnProperty.call(payload, "title")) {
        updates.title = payload.title;
    }
    if (Object.prototype.hasOwnProperty.call(payload, "description")) {
        updates.description = payload.description;
    }
    if (Object.prototype.hasOwnProperty.call(payload, "completed")) {
        if (typeof payload.completed !== "boolean") {
            throw new AppError("Completed status must be a boolean", 400);
        }
        updates.completed = payload.completed;
    }

    if (Object.keys(updates).length === 0) {
        throw new AppError("Provide at least one field to update (title, description, or completed)", 400);
    }

    const updatedTask = await Task.findByIdAndUpdate(id, updates, {
        new: true,
        runValidators: true,
    });

    if (!updatedTask) {
        throw new AppError("Task not found", 404);
    }

    return updatedTask;
};

const updateTaskStatus = async (id, completed) => {
    assertValidObjectId(id);

    const task = await Task.findById(id);
    if (!task) {
        throw new AppError("Task not found", 404);
    }

    if (completed === undefined) {
        task.completed = !task.completed;
    } else if (typeof completed === "boolean") {
        task.completed = completed;
    } else {
        throw new AppError("Completed status must be a boolean", 400);
    }

    await task.save();
    return task;
};

const deleteTask = async (id) => {
    assertValidObjectId(id);

    const deletedTask = await Task.findByIdAndDelete(id);
    if (!deletedTask) {
        throw new AppError("Task not found", 404);
    }

    return deletedTask;
};

module.exports = {
    createTask,
    getAllTasks,
    searchTasks,
    getTaskById,
    updateTask,
    updateTaskStatus,
    deleteTask,
};
