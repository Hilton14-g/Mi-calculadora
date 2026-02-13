// Agrega el valor presionado a la pantalla
function agregar(valor) {
  document.getElementById('pantalla').value += valor;
}

// Evalúa la expresión matemática
function calcular() {
  try {
    let resultado = eval(document.getElementById('pantalla').value);
    document.getElementById('pantalla').value = resultado;
  } catch (error) {
    document.getElementById('pantalla').value = "Error";
  }
}

// Limpia la pantalla
function limpiar() {
  document.getElementById('pantalla').value = '';
}
