const URL_BASE = "https://dummyjson.com/products";

const btnConsultar = document.getElementById("btnConsultar");
const btnError = document.getElementById("btnError");
const mensaje = document.getElementById("mensaje");
const contenedor = document.getElementById("productos");

function mostrarMensaje(texto, esError = false) {
  mensaje.textContent = texto;
  mensaje.classList.toggle("error", esError);
}

// fetch solo falla por sí mismo ante problemas de red:
// un 404 o 500 se debe revisar con respuesta.ok
async function pedirJSON(url) {
  const respuesta = await fetch(url);
  if (!respuesta.ok) {
    throw new Error(`el servidor respondió con el código ${respuesta.status}`);
  }
  return respuesta.json(); // convierte el texto JSON en un objeto JavaScript
}

function crearElemento(etiqueta, texto, clase) {
  const elemento = document.createElement(etiqueta);
  elemento.textContent = texto; // textContent no interpreta HTML
  if (clase) elemento.className = clase;
  return elemento;
}

function mostrarProductos(productos) {
  for (const p of productos) {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta";
    tarjeta.append(
      crearElemento("h2", p.title),
      crearElemento("p", `$${p.price.toFixed(2)}`, "precio"),
      crearElemento("p", `Categoría: ${p.category}`, "categoria")
    );
    contenedor.append(tarjeta);
  }
}

async function consultar(url) {
  btnConsultar.disabled = btnError.disabled = true;
  contenedor.replaceChildren();
  mostrarMensaje("Cargando...");
  try {
    const datos = await pedirJSON(url);
    mostrarProductos(datos.products ?? [datos]);
    mostrarMensaje("Consulta realizada correctamente.");
  } catch (error) {
    console.error(error);
    mostrarMensaje(`No se pudo obtener la información: ${error.message}.`, true);
  } finally {
    btnConsultar.disabled = btnError.disabled = false;
  }
}

btnConsultar.addEventListener("click", () => consultar(`${URL_BASE}?limit=8`));
btnError.addEventListener("click", () => consultar(`${URL_BASE}/999999`));
