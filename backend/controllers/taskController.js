const taskService = require("../services/taskService");

const createTask = async (req, res, next) => {
    try {
        const task = await taskService.createTask(req.body || {});
        return res.status(201).json({
            success: true,
            message: "Task created successfully",
            data: task,
        });
    } catch (error) {
        return next(error);
    }
};

const getTasks = async (req, res, next) => {
    try {
        const { search, q, status } = req.query;
        const tasks = await taskService.getAllTasks({
            search: search ?? q,
            status,
        });
        return res.status(200).json({
            success: true,
            count: tasks.length,
            data: tasks,
        });
    } catch (error) {
        return next(error);
    }
};

const searchTasks = async (req, res, next) => {
    try {
        const { q, search, title, status } = req.query;
        const queryText = q ?? search ?? title;
        const tasks = await taskService.searchTasks(queryText, status);
        return res.status(200).json({
            success: true,
            count: tasks.length,
            data: tasks,
        });
    } catch (error) {
        return next(error);
    }
};

const getTaskById = async (req, res, next) => {
    try {
        const task = await taskService.getTaskById(req.params.id);
        return res.status(200).json({
            success: true,
            data: task,
        });
    } catch (error) {
        return next(error);
    }
};

const updateTask = async (req, res, next) => {
    try {
        const task = await taskService.updateTask(req.params.id, req.body || {});
        return res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: task,
        });
    } catch (error) {
        return next(error);
    }
};

const updateTaskStatus = async (req, res, next) => {
    try {
        const completed = req.body ? req.body.completed : undefined;
        const task = await taskService.updateTaskStatus(req.params.id, completed);
        return res.status(200).json({
            success: true,
            message: "Task status updated successfully",
            data: task,
        });
    } catch (error) {
        return next(error);
    }
};

const deleteTask = async (req, res, next) => {
    try {
        const task = await taskService.deleteTask(req.params.id);
        return res.status(200).json({
            success: true,
            message: "Task deleted successfully",
            data: task,
        });
    } catch (error) {
        return next(error);
    }
};

module.exports = {
    createTask,
    getTasks,
    searchTasks,
    getTaskById,
    updateTask,
    updateTaskStatus,
    deleteTask,
};
