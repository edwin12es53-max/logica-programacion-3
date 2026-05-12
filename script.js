document.getElementById("numInput").addEventListener("keydown", function (e) {
  if (e.key === "Enter") calcularFactorial();
});

function factorial(n) {
  if (n === 0 || n === 1) return 1;
  let resultado = 1;
  for (let i = 2; i <= n; i++) {
    resultado *= i;
  }
  return resultado;
}

function calcularFactorial() {
  const input = document.getElementById("numInput").value.trim();
  const mensaje = document.getElementById("mensaje");
  const resultado = document.getElementById("resultado");


  mensaje.textContent = "";
  resultado.textContent = "";

  
  if (input === "") {
    mensaje.textContent = "Error: el campo está vacío. Ingresa un número.";
    console.error("Error: campo vacío.");
    return;
  }

  
  const n = Number(input);

  if (isNaN(n)) {
    mensaje.textContent = `Error: "${input}" no es un número. Intenta de nuevo.`;
    console.error(`Error de tipo: "${input}" no es de tipo number.`);
    return;
  }

  if (!Number.isInteger(n)) {
    mensaje.textContent = "Error: el número debe ser un entero (sin decimales).";
    console.error(`Error: ${n} no es un entero.`);
    return;
  }

  if (n < 0) {
    mensaje.textContent = "Error: el factorial no está definido para números negativos.";
    console.error(`Error: ${n} es negativo.`);
    return;
  }

  
  const res = factorial(n);
  resultado.textContent = `${n}! = ${res}`;
  console.log(`${n}! = ${res}`);
}
