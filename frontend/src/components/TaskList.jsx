import TaskItem from "./TaskItem";

export default function TaskList({
    tasks,
    isLoading,
    busyTaskId,
    hasActiveFilters,
    onToggleStatus,
    onUpdateTask,
    onDeleteTask,
    onResetFilters,
}) {
    if (isLoading) {
        return (
            <div className="state-box card" role="status" aria-live="polite">
                <div className="spinner" aria-hidden="true" />
                <p>Loading tasks from MongoDB...</p>
            </div>
        );
    }

    if (tasks.length === 0) {
        return (
            <div className="state-box card">
                <h3>{hasActiveFilters ? "No matching tasks found" : "No tasks yet"}</h3>
                <p>
                    {hasActiveFilters
                        ? "Try clearing your search text or changing the status filter."
                        : "Use the form above to create your first task."}
                </p>
                {hasActiveFilters && (
                    <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={onResetFilters}
                    >
                        Reset Filters
                    </button>
                )}
            </div>
        );
    }

    return (
        <ul className="task-list">
            {tasks.map((task) => (
                <TaskItem
                    key={task._id}
                    task={task}
                    isBusy={busyTaskId === task._id}
                    onToggleStatus={onToggleStatus}
                    onUpdateTask={onUpdateTask}
                    onDeleteTask={onDeleteTask}
                />
            ))}
        </ul>
    );
}
