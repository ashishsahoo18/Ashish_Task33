const dns = require("node:dns");
if (dns.getServers().every((server) => server === "127.0.0.1" || server === "::1")) {
    dns.setServers(["8.8.8.8", "1.1.1.1"]);
}

const fs = require("node:fs");
const path = require("node:path");
const envPath = path.join(__dirname, ".env");
if (fs.existsSync(envPath)) {
    require("dotenv").config({ path: envPath, quiet: true });
}

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const connectDB = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");
const { AppError, notFoundHandler, errorHandler } = require("./middleware/errorHandler");

const app = express();

const configuredOrigins = (process.env.CORS_ORIGINS || process.env.CLIENT_URL || "")
    .split(",")
    .map((origin) => origin.trim().replace(/\/+$/, ""))
    .filter(Boolean);

const devOrigins =
    process.env.NODE_ENV === "production"
        ? []
        : ["http://localhost:5173", "http://127.0.0.1:5173"];

const allowedOrigins = new Set([...configuredOrigins, ...devOrigins]);

app.use(
    cors({
        origin: (origin, callback) => {
            if (!origin) {
                return callback(null, true);
            }
            const normalized = origin.replace(/\/+$/, "");
            if (allowedOrigins.size === 0 || allowedOrigins.has(normalized)) {
                return callback(null, true);
            }
            return callback(new AppError("CORS policy: Origin not allowed", 403));
        },
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);
app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "To-Do List API is running successfully!",
        database: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
    });
});

app.use("/api/tasks", taskRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();
