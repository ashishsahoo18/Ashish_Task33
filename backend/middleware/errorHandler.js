class AppError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
        this.name = "AppError";
    }
}

const notFoundHandler = (req, res, next) => {
    next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404));
};

const errorHandler = (err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({
            success: false,
            message: "Invalid JSON payload",
        });
    }

    if (err.name === "ValidationError") {
        const errors = Object.values(err.errors).map((e) => e.message);
        return res.status(400).json({
            success: false,
            message: errors[0] || "Validation failed",
            errors,
        });
    }

    if (err.name === "CastError") {
        return res.status(400).json({
            success: false,
            message: "Invalid task ID format",
        });
    }

    const statusCode = err.statusCode || 500;
    const message =
        statusCode >= 500 ? "Internal server error" : err.message || "Request failed";

    if (statusCode >= 500) {
        console.error("Unhandled server error:", err);
    }

    return res.status(statusCode).json({
        success: false,
        message,
    });
};

module.exports = {
    AppError,
    notFoundHandler,
    errorHandler,
};
