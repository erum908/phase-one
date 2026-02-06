"use client";

// Types
import { User } from "@shared/types/User";

// ====================
// API BASE URL
// ====================
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";

console.log("API BASE URL =", API_BASE_URL);

// ====================
// Token Helpers
// ====================
const getAuthToken = (): string | null => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("authToken");
};

const setAuthToken = (token: string): void => {
  if (typeof window === "undefined") return;
  localStorage.setItem("authToken", token);
};

const removeAuthToken = (): void => {
  if (typeof window === "undefined") return;
  localStorage.removeItem("authToken");
};

// ====================
// Register
// ====================
export const register = async (
  email: string,
  password: string
): Promise<User> => {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    // Check if it's a network error
    if (response.status === 0) {
      throw new Error("Unable to connect to the server. Please check your internet connection and try again.");
    }
    const text = await response.text();
    throw new Error(text || "Registration failed");
  }

  return response.json();
};

// ====================
// Login
// ====================
export const login = async (
  email: string,
  password: string
): Promise<{ access_token: string; token_type: string }> => {
  // Backend expects form data, not JSON
  const formData = new FormData();
  formData.append('username', email);
  formData.append('password', password);

  const response = await fetch(`${API_BASE_URL}/auth/token`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    // Check if it's a network error
    if (response.status === 0) {
      throw new Error("Unable to connect to the server. Please check your internet connection and try again.");
    }
    const text = await response.text();
    throw new Error(text || "Login failed");
  }

  const data = await response.json();

  if (data?.access_token) {
    setAuthToken(data.access_token);
  }

  return data;
};

// ====================
// Logout
// ====================
export const logout = (): void => {
  removeAuthToken();
};

// ====================
// Current User
// ====================
export const getCurrentUser = async (): Promise<User> => {
  const token = getAuthToken();
  if (!token) {
    throw new Error("No authentication token found");
  }

  const response = await fetch(`${API_BASE_URL}/auth/me`, {
    method: "GET",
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
    throw new Error(text || "Failed to get current user");
  }

  return response.json();
};

// ====================
// Auth State Check
// ====================
export const isAuthenticated = (): boolean => {
  return !!getAuthToken();
};