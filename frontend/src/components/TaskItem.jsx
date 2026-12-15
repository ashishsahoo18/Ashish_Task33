import { useState } from "react";

export default function TaskItem({
    task,
    isBusy,
    onToggleStatus,
    onUpdateTask,
    onDeleteTask,
}) {
    const [isEditing, setIsEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(task.title);
    const [editDescription, setEditDescription] = useState(task.description || "");
    const [editError, setEditError] = useState("");

    const handleStartEdit = () => {
        setEditTitle(task.title);
        setEditDescription(task.description || "");
        setEditError("");
        setIsEditing(true);
    };

    const handleCancelEdit = () => {
        setIsEditing(false);
        setEditError("");
    };

    const handleSaveEdit = async (event) => {
        event.preventDefault();
        const trimmedTitle = editTitle.trim();

        if (!trimmedTitle) {
            setEditError("Task title cannot be empty.");
            return;
        }

        const updated = await onUpdateTask(task._id, {
            title: trimmedTitle,
            description: editDescription.trim(),
        });

        if (updated) {
            setIsEditing(false);
            setEditError("");
        }
    };

    const formattedDate = task.createdAt
        ? new Date(task.createdAt).toLocaleString(undefined, {
              dateStyle: "medium",
              timeStyle: "short",
          })
        : "";

    return (
        <li className={`task-item card ${task.completed ? "task-completed" : ""}`}>
            {isEditing ? (
                <form className="edit-form" onSubmit={handleSaveEdit}>
                    <div className="form-group">
                        <label htmlFor={`edit-title-${task._id}`}>Title</label>
                        <input
                            id={`edit-title-${task._id}`}
                            type="text"
                            value={editTitle}
                            onChange={(e) => {
                                setEditTitle(e.target.value);
                                if (editError) setEditError("");
                            }}
                            disabled={isBusy}
                            maxLength={120}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor={`edit-desc-${task._id}`}>Description</label>
                        <textarea
                            id={`edit-desc-${task._id}`}
                            rows="2"
                            value={editDescription}
                            onChange={(e) => setEditDescription(e.target.value)}
                            disabled={isBusy}
                            maxLength={500}
                        />
                    </div>
                    {editError && (
                        <p className="field-error" role="alert">
                            {editError}
                        </p>
                    )}
                    <div className="item-actions">
                        <button
                            type="submit"
                            className="btn btn-primary btn-sm"
                            disabled={isBusy}
                        >
                            {isBusy ? "Saving..." : "Save"}
                        </button>
                        <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={handleCancelEdit}
                            disabled={isBusy}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            ) : (
                <div className="task-row">
                    <div className="task-main">
                        <button
                            type="button"
                            className={`status-checkbox ${task.completed ? "checked" : ""}`}
                            onClick={() => onToggleStatus(task._id, !task.completed)}
                            disabled={isBusy}
                            aria-label={
                                task.completed
                                    ? `Mark "${task.title}" as pending`
                                    : `Mark "${task.title}" as completed`
                            }
                            title={
                                task.completed ? "Mark as pending" : "Mark as completed"
                            }
                        >
                            {task.completed ? "✓" : ""}
                        </button>

                        <div className="task-content">
                            <div className="task-title-row">
                                <h3 className="task-title">{task.title}</h3>
                                <span
                                    className={`status-badge ${
                                        task.completed ? "badge-done" : "badge-pending"
                                    }`}
                                >
                                    {task.completed ? "Completed" : "Pending"}
                                </span>
                            </div>

                            {task.description && (
                                <p className="task-description">{task.description}</p>
                            )}

                            {formattedDate && (
                                <span className="task-meta">Created {formattedDate}</span>
                            )}
                        </div>
                    </div>

                    <div className="item-actions">
                        <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={handleStartEdit}
                            disabled={isBusy}
                        >
                            Edit
                        </button>
                        <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={() => onDeleteTask(task._id)}
                            disabled={isBusy}
                        >
                            {isBusy ? "..." : "Delete"}
                        </button>
                    </div>
                </div>
            )}
        </li>
    );
}
