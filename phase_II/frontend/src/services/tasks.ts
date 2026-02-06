"use client";

// Types
import { Task, TaskCreate, TaskUpdate } from "@shared/types/Task";

// ====================
// API BASE URL
// ====================
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";

console.log("TASK API BASE URL =", API_BASE_URL);

// ====================
// Token Helpers
// ====================
const getAuthToken = (): string | null => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("authToken");
};

// ====================
// Get All Tasks
// ====================
export const getAllTasks = async (): Promise<Task[]> => {
  const token = getAuthToken();
  if (!token) {
    throw new Error("No authentication token found");
  }

  const response = await fetch(`${API_BASE_URL}/tasks/`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    const text = await response.text();
    // Check if it's a network error
    if (response.status === 0) {
      throw new Error("Unable to connect to the server. Please check your internet connection and try again.");
    }
    throw new Error(text || "Failed to get tasks");
  }

  return response.json();
};

// ====================
// Create Task
// ====================
export const createTask = async (taskData: TaskCreate): Promise<Task> => {
  const token = getAuthToken();
  if (!token) {
    throw new Error("No authentication token found");
  }

  const response = await fetch(`${API_BASE_URL}/tasks/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify(taskData),
  });

  if (!response.ok) {
    // Check if it's a network error
    if (response.status === 0) {
      throw new Error("Unable to connect to the server. Please check your internet connection and try again.");
    }
    const text = await response.text();
    throw new Error(text || "Failed to create task");
  }

  return response.json();
};

// ====================
// Update Task
// ====================
export const updateTask = async (id: number, taskData: TaskUpdate): Promise<Task> => {
  const token = getAuthToken();
  if (!token) {
    throw new Error("No authentication token found");
  }

  const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify(taskData),
  });

  if (!response.ok) {
    // Check if it's a network error
    if (response.status === 0) {
      throw new Error("Unable to connect to the server. Please check your internet connection and try again.");
    }
    const text = await response.text();
    throw new Error(text || "Failed to update task");
  }

  return response.json();
};

// ====================
// Toggle Task Completion
// ====================
export const toggleTaskCompletion = async (id: number): Promise<Task> => {
  const token = getAuthToken();
  if (!token) {
    throw new Error("No authentication token found");
  }

  const response = await fetch(`${API_BASE_URL}/tasks/${id}/toggle`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    // Check if it's a network error
    if (response.status === 0) {
      throw new Error("Unable to connect to the server. Please check your internet connection and try again.");
    }
    const text = await response.text();
    throw new Error(text || "Failed to toggle task completion");
  }

  return response.json();
};

// ====================
// Delete Task
// ====================
export const deleteTask = async (id: number): Promise<void> => {
  const token = getAuthToken();
  if (!token) {
    throw new Error("No authentication token found");
  }

  const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    // Check if it's a network error
    if (response.status === 0) {
      throw new Error("Unable to connect to the server. Please check your internet connection and try again.");
    }
    const text = await response.text();
    throw new Error(text || "Failed to delete task");
  }
};