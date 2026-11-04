// DOM

const contadorSpan = document.getElementById("contador-carrito");
const btnAgregar = document.getElementById("btn-agregar");

let cantidadArticulos = Number(localStorage.getItem("cantidadCarrito")) || 0;

contadorSpan.textContent = cantidadArticulos;
console.log("Cantidad cargada desde localStorage:", cantidadArticulos);

btnAgregar.addEventListener("click", () => {
  cantidadArticulos++;
  contadorSpan.textContent = cantidadArticulos;
  localStorage.setItem("cantidadCarrito", cantidadArticulos);
  console.log("Nuevo total de artículos guardado:", cantidadArticulos);
});