// utils/api.js
const BASE_URL = "https://fakestoreapi.com/products";

export async function getAllProducts() {
  const res = await fetch(BASE_URL);
  return await res.json();
}

export async function getProductById(id) {
  const res = await fetch(`${BASE_URL}/${id}`);
  return await res.json();
}

export async function createProduct(title, price, category) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    body: JSON.stringify({
      title,
      price: Number(price),
      category,
    }),
    headers: { "Content-Type": "application/json" },
  });
  return await res.json();
}

export async function deleteProduct(id) {
  const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
  return await res.json();
}
 