
const textarea = document.getElementById('comentarios');
const contador = document.getElementById('contador');

textarea.addEventListener('input', () => {

    let cantidadCaracteres = textarea.value.length;

    contador.textContent = cantidadCaracteres;
});