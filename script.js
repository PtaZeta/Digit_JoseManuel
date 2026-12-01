document.getElementById("anio").textContent = new Date().getFullYear();

document.getElementById("btn").addEventListener("click", function () {
  const ahora = new Date();
  const dia = ahora.getDay();
  const hora = ahora.getHours();
  let abierto = false;
  if (dia >= 1 && dia <= 5) abierto = hora >= 8 && hora < 21;
  if (dia === 6) abierto = hora >= 9 && hora < 14;
  document.getElementById("estado").textContent =
    abierto ? "Ahora mismo estamos abiertos." : "Ahora mismo estamos cerrados.";
});
