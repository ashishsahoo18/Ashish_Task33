import { useState } from "react";

export default function TaskForm({ onCreateTask, isSubmitting }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [validationError, setValidationError] = useState("");

    const handleSubmit = async (event) => {
        event.preventDefault();
        const trimmedTitle = title.trim();

        if (!trimmedTitle) {
            setValidationError("Please enter a task title.");
            return;
        }

        if (trimmedTitle.length > 120) {
            setValidationError("Task title cannot exceed 120 characters.");
            return;
        }

        if (description.trim().length > 500) {
            setValidationError("Description cannot exceed 500 characters.");
            return;
        }

        setValidationError("");
        const created = await onCreateTask({
            title: trimmedTitle,
            description: description.trim(),
        });

        if (created) {
            setTitle("");
            setDescription("");
        }
    };

    return (
        <form className="task-form card" onSubmit={handleSubmit} noValidate>
            <div className="form-header">
                <h2>Add a New Task</h2>
                <span className="char-counter">{title.trim().length}/120</span>
            </div>

            <div className="form-group">
                <label htmlFor="task-title">
                    Title <span className="required">*</span>
                </label>
                <input
                    id="task-title"
                    type="text"
                    placeholder="e.g., Complete MERN API documentation"
                    value={title}
                    onChange={(e) => {
                        setTitle(e.target.value);
                        if (validationError) setValidationError("");
                    }}
                    disabled={isSubmitting}
                    maxLength={120}
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="task-description">Description (optional)</label>
                <textarea
                    id="task-description"
                    rows="2"
                    placeholder="Add extra notes or details..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    disabled={isSubmitting}
                    maxLength={500}
                />
            </div>

            {validationError && (
                <p className="field-error" role="alert">
                    {validationError}
                </p>
            )}

            <div className="form-actions">
                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? "Adding Task..." : "+ Add Task"}
                </button>
            </div>
        </form>
    );
}
