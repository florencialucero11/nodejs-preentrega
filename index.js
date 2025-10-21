// index.js

const BASE_URL = "https://fakestoreapi.com";

// Obtenemos los argumentos de la terminal
const [,, method, resource, ...params] = process.argv;

// Función principal
async function main() {
  if (!method || !resource) {
    console.log(" Uso correcto: npm run start <METHOD> <RESOURCE> [params]");
    console.log("Ejemplo: npm run start GET products");
    return;
  }

  const [endpoint, id] = resource.split("/");

  try {
    switch (method.toUpperCase()) {
      case "GET":
        if (endpoint === "products" && !id) {
          await getAllProducts();
        } else if (endpoint === "products" && id) {
          await getProductById(id);
        }
        break;

      case "POST":
        if (endpoint === "products") {
          const [title, price, category] = params;
          await createProduct(title, price, category);
        }
        break;

      case "DELETE":
        if (endpoint === "products" && id) {
          await deleteProduct(id);
        }
        break;

      default:
        console.log(" Método no reconocido. Usa GET, POST o DELETE.");
    }
  } catch (error) {
    console.error(" Error:", error.message);
  }
}

// ───────────────────────────────────────────────
// Funciones para interactuar con la API
// ───────────────────────────────────────────────

async function getAllProducts() {
  const response = await fetch(`${BASE_URL}/products`);
  const products = await response.json();
  showProducts(products);
}

async function getProductById(id) {
  const response = await fetch(`${BASE_URL}/products/${id}`);

  if (!response.ok) {
    console.log(` No se encontró el producto con ID ${id}`);
    return;
  }

  const product = await response.json();
  showProduct(product);
}


async function createProduct(title, price, category) {
  const newProduct = { title, price, category };
  const response = await fetch(`${BASE_URL}/products`, {
    method: "POST",
    body: JSON.stringify(newProduct),
    headers: { "Content-Type": "application/json" },
  });
  const created = await response.json();

  console.log("\n Producto creado exitosamente:");
  console.log("──────────────────────────────");
  console.log(` ID: ${created.id || "No disponible (API fake)"}`);
  console.log(` Título: ${created.title}`);
  console.log(` Precio: $${created.price}`);
  console.log(` Categoría: ${created.category}`);
  console.log("──────────────────────────────");
}

async function deleteProduct(id) {
  const response = await fetch(`${BASE_URL}/products/${id}`, {
    method: "DELETE",
  });
  const result = await response.json();

  console.log("\n Producto eliminado:");
  console.log("──────────────────────────────");
  console.log(`ID: ${result.id}`);
  console.log(`Título: ${result.title}`);
  console.log("──────────────────────────────");
}

// ───────────────────────────────────────────────

// ───────────────────────────────────────────────

function showProducts(products) {
  console.log("\n Lista de Productos:");
  console.log("──────────────────────────────");
  products.forEach((p) => {
    console.log(` ID: ${p.id}`);
    console.log(` Título: ${p.title}`);
    console.log(` Precio: $${p.price}`);
    console.log(` Categoría: ${p.category}`);
    console.log("──────────────────────────────");
  });
}

function showProduct(p) {
  console.log("\n Producto Encontrado:");
  console.log("──────────────────────────────");
  console.log(` ID: ${p.id}`);
  console.log(` Título: ${p.title}`);
  console.log(` Precio: $${p.price}`);
  console.log(` Categoría: ${p.category}`);
  console.log(` Imagen: ${p.image}`);
  console.log("──────────────────────────────");
}


main();
