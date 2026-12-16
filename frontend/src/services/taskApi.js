import axios from "axios";

const configuredBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim().replace(
    /\/+$/,
    ""
);

const API_BASE_URL =
    configuredBaseUrl ||
    (import.meta.env.DEV ? "http://localhost:5000/api" : "");

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    timeout: 15000,
    headers: {
        "Content-Type": "application/json",
    },
});

apiClient.interceptors.request.use((config) => {
    if (!API_BASE_URL) {
        return Promise.reject(
            new Error(
                "Frontend API URL is not configured. Set VITE_API_BASE_URL in your deployment environment."
            )
        );
    }
    return config;
});

export function extractErrorMessage(error, fallback = "Something went wrong") {
    if (error?.response?.data?.message) {
        return error.response.data.message;
    }
    if (error?.code === "ECONNABORTED") {
        return "Request timed out. Please check your connection and try again.";
    }
    if (error?.request && !error?.response) {
        return "Cannot reach the backend server. Please verify the API service is running and reachable.";
    }
    return error?.message || fallback;
}

export async function fetchTasks({ search = "", status = "all" } = {}) {
    const trimmedSearch = search.trim();
    const params = {};

    if (status && status !== "all") {
        params.status = status;
    }

    if (trimmedSearch) {
        params.q = trimmedSearch;
        const response = await apiClient.get("/tasks/search", { params });
        return response.data.data;
    }

    const response = await apiClient.get("/tasks", { params });
    return response.data.data;
}

export async function createTask({ title, description }) {
    const response = await apiClient.post("/tasks", { title, description });
    return response.data.data;
}

export async function updateTask(id, { title, description }) {
    const response = await apiClient.put(`/tasks/${id}`, { title, description });
    return response.data.data;
}

export async function updateTaskStatus(id, completed) {
    const response = await apiClient.patch(`/tasks/${id}/status`, { completed });
    return response.data.data;
}

export async function deleteTask(id) {
    const response = await apiClient.delete(`/tasks/${id}`);
    return response.data.data;
}
