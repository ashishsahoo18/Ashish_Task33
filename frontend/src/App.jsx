import { useCallback, useEffect, useState } from "react";
import TaskForm from "./components/TaskForm";
import SearchFilterBar from "./components/SearchFilterBar";
import TaskList from "./components/TaskList";
import {
    createTask,
    deleteTask,
    extractErrorMessage,
    fetchTasks,
    updateTask,
    updateTaskStatus,
} from "./services/taskApi";

export default function App() {
    const [tasks, setTasks] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [busyTaskId, setBusyTaskId] = useState(null);
    const [errorMessage, setErrorMessage] = useState("");

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(searchQuery);
        }, 250);
        return () => clearTimeout(timer);
    }, [searchQuery]);

    const loadTasks = useCallback(async () => {
        setIsLoading(true);
        setErrorMessage("");
        try {
            const data = await fetchTasks({
                search: debouncedSearch,
                status: statusFilter,
            });
            setTasks(data);
        } catch (error) {
            setErrorMessage(
                extractErrorMessage(error, "Failed to load tasks from server.")
            );
        } finally {
            setIsLoading(false);
        }
    }, [debouncedSearch, statusFilter]);

    useEffect(() => {
        loadTasks();
    }, [loadTasks]);

    const handleCreateTask = async (payload) => {
        setIsSubmitting(true);
        setErrorMessage("");
        try {
            await createTask(payload);
            await loadTasks();
            return true;
        } catch (error) {
            setErrorMessage(
                extractErrorMessage(error, "Failed to create task.")
            );
            return false;
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleUpdateTask = async (id, payload) => {
        setBusyTaskId(id);
        setErrorMessage("");
        try {
            const updated = await updateTask(id, payload);
            setTasks((prev) =>
                prev.map((item) => (item._id === id ? updated : item))
            );
            return true;
        } catch (error) {
            setErrorMessage(
                extractErrorMessage(error, "Failed to update task.")
            );
            return false;
        } finally {
            setBusyTaskId(null);
        }
    };

    const handleToggleStatus = async (id, completed) => {
        setBusyTaskId(id);
        setErrorMessage("");
        try {
            const updated = await updateTaskStatus(id, completed);
            if (statusFilter !== "all") {
                await loadTasks();
            } else {
                setTasks((prev) =>
                    prev.map((item) => (item._id === id ? updated : item))
                );
            }
        } catch (error) {
            setErrorMessage(
                extractErrorMessage(error, "Failed to update task status.")
            );
        } finally {
            setBusyTaskId(null);
        }
    };

    const handleDeleteTask = async (id) => {
        setBusyTaskId(id);
        setErrorMessage("");
        try {
            await deleteTask(id);
            setTasks((prev) => prev.filter((item) => item._id !== id));
        } catch (error) {
            setErrorMessage(
                extractErrorMessage(error, "Failed to delete task.")
            );
        } finally {
            setBusyTaskId(null);
        }
    };

    const handleResetFilters = () => {
        setSearchQuery("");
        setDebouncedSearch("");
        setStatusFilter("all");
    };

    const completedCount = tasks.filter((task) => task.completed).length;
    const hasActiveFilters =
        debouncedSearch.trim().length > 0 || statusFilter !== "all";

    return (
        <div className="app-shell">
            <header className="app-header">
                <span className="eyebrow">MERN Stack • Task 33</span>
                <h1>To-Do List Manager</h1>
                <p className="subtitle">
                    Organize daily work with live search, status tracking, and
                    MongoDB Atlas persistence.
                </p>
            </header>

            <main className="app-main">
                {errorMessage && (
                    <div className="error-banner" role="alert">
                        <span>{errorMessage}</span>
                        <div className="error-actions">
                            <button
                                type="button"
                                className="btn btn-secondary btn-sm"
                                onClick={loadTasks}
                            >
                                Retry
                            </button>
                            <button
                                type="button"
                                className="btn-clear"
                                onClick={() => setErrorMessage("")}
                                aria-label="Dismiss error"
                            >
                                ×
                            </button>
                        </div>
                    </div>
                )}

                <TaskForm
                    onCreateTask={handleCreateTask}
                    isSubmitting={isSubmitting}
                />

                <SearchFilterBar
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    statusFilter={statusFilter}
                    onStatusFilterChange={setStatusFilter}
                    totalCount={tasks.length}
                    completedCount={completedCount}
                />

                <TaskList
                    tasks={tasks}
                    isLoading={isLoading}
                    busyTaskId={busyTaskId}
                    hasActiveFilters={hasActiveFilters}
                    onToggleStatus={handleToggleStatus}
                    onUpdateTask={handleUpdateTask}
                    onDeleteTask={handleDeleteTask}
                    onResetFilters={handleResetFilters}
                />
            </main>
        </div>
    );
}
