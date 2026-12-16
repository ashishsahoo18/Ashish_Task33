
const mongoose = require("mongoose");

const connectDB = async () => {
    const mongoUrl = process.env.MONGO_URL;

    if (!mongoUrl) {
        console.error(
            "MongoDB Connection Failed: MONGO_URL is missing. Set it in backend/.env locally or in your host environment variables (e.g., Render)."
        );
        process.exit(1);
    }

    if (!/^mongodb(?:\+srv)?:\/\//.test(mongoUrl)) {
        console.error("MongoDB Connection Failed: MONGO_URL must start with mongodb:// or mongodb+srv://");
        process.exit(1);
    }

    try {
        await mongoose.connect(mongoUrl, {
            serverSelectionTimeoutMS: 15000,
            connectTimeoutMS: 15000,
        });

        console.log("MongoDB Connected Successfully!");
    } catch (error) {
        console.error("MongoDB Connection Failed: Check Atlas IP Access List, credentials, and network/TLS settings.");
        console.error("Error name:", error.name || "Unknown");
        console.error("Error message:", error.message || "No error message");
        console.error("Cause:", error.cause?.message || "No cause message");

        if (error.reason?.servers) {
            console.error("Server diagnostics:");

            for (const [address, server] of error.reason.servers.entries()) {
                console.error({
                    address,
                    type: server.type || server.description?.type || "Unknown",
                    error: server.error?.message || "No underlying error message"
                });
            }
        }

        process.exit(1);
    }
};

module.exports = connectDB;
