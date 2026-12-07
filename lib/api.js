export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export function normalizeProduct(item) {
  return {
    ...item,
    image: item.image_url || item.image,
    shortDescription: item.short_description || item.shortDescription,
  };
}

export async function fetchProducts(category = "All") {
  const query =
    category && category !== "All"
      ? `?category=${encodeURIComponent(category)}`
      : "";
  const res = await fetch(`${API_URL}/api/products${query}`, {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error("Failed to load products from backend");
  }
  const data = await res.json();
  return data.map(normalizeProduct);
}

export async function fetchServices() {
  const res = await fetch(`${API_URL}/api/services`, {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error("Failed to load services from backend");
  }
  return res.json();
}

export async function submitInquiry(payload) {
  const res = await fetch(`${API_URL}/api/inquiries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.detail || "Could not submit inquiry");
  }
  return data;
}

export async function registerUser(payload) {
  const res = await fetch(`${API_URL}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.detail || "Registration failed");
  }
  return data;
}

export async function loginUser(payload) {
  const res = await fetch(`${API_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.detail || "Login failed");
  }
  return data;
}

export async function fetchCurrentUser(token) {
  const res = await fetch(`${API_URL}/api/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error("Session expired");
  }
  return res.json();
}

