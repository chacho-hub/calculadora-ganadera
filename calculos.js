function calcular(tipo) {
  const cantidad = document.getElementById(tipo + "Cantidad").value;
  const precio = document.getElementById(tipo + "Precio").value;
  const costo = document.getElementById(tipo + "Costo").value;

  const total = cantidad * precio;
  const ganancia = total - costo;

  document.getElementById(tipo + "Resultado").innerHTML =
    "Total: $" + total + " | Ganancia: $" + ganancia;
}