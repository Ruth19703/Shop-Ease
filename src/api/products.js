
const BASE_URL = "https://dummyjson.com";

// Handle API responses and errors
async function handleResponse(response) {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));

    throw new Error(
      errorData.message || "Something went wrong. Please try again."
    );
  }

  return response.json();
}

// Fetch all products
export async function fetchProducts({
  limit = 30,
  skip = 0,
  signal,
} = {}) {
  const response = await fetch(
    `${BASE_URL}/products?limit=${limit}&skip=${skip}`,
    { signal }
  );

  return handleResponse(response);
}

// Fetch products by category
export async function fetchProductsByCategory(
  category,
  { limit = 30, skip = 0, signal } = {}
) {
  const response = await fetch(
    `${BASE_URL}/products/category/${encodeURIComponent(category)}?limit=${limit}&skip=${skip}`,
    { signal }
  );

  return handleResponse(response);
}

// Fetch all categories
export async function fetchCategories({ signal } = {}) {
  const response = await fetch(
    `${BASE_URL}/products/categories`,
    { signal }
  );

  return handleResponse(response);
}

// Fetch a single product
export async function fetchProductById(id, { signal } = {}) {
  const response = await fetch(
    `${BASE_URL}/products/${id}`,
    { signal }
  );

  return handleResponse(response);
}

// Add a product
export async function addProduct(product) {
  const response = await fetch(`${BASE_URL}/products/add`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(product),
  });

  return handleResponse(response);
}

// Update a product
export async function updateProduct({ id, ...product }) {
  const response = await fetch(`${BASE_URL}/products/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(product),
  });

  return handleResponse(response);
}

// Delete a product
export async function deleteProduct(id) {
  const response = await fetch(`${BASE_URL}/products/${id}`, {
    method: "DELETE",
  });

  return handleResponse(response);
}