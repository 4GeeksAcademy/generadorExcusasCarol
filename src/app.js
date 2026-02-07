import "bootstrap";
import "./style.css";

// 📦 Arrays de datos para construir excusas
const who = ['The dog', 'My grandma', 'The mailman', 'My bird'];
const action = ['ate', 'peed', 'crushed', 'broke'];
const what = ['my homework', 'my phone', 'the car'];
const when = ['before the class', 'when I was sleeping', 'while I was exercising', 'during my lunch', 'while I was praying'];

/**
 * Selecciona un elemento aleatorio de un array
 * @param {Array} array - Array del cual seleccionar
 * @returns {*} Elemento aleatorio del array
 */
const getRandomElement = array => {
  const randomIndex = Math.floor(Math.random() * array.length);
  return array[randomIndex];
};

/**
 * Genera una excusa aleatoria combinando las partes
 * @returns {string} La excusa completa
 */
const generateExcuse = () => {
  return `${getRandomElement(who)} ${getRandomElement(action)} ${getRandomElement(what)} ${getRandomElement(when)}`;
};

/**
 * Actualiza el DOM con una nueva excusa
 * Incluye animación fade para mejor UX
 */
const displayExcuse = () => {
  const text = document.getElementById("excusa");
  
  // Animación fade-out
  text.style.opacity = '0';
  
  setTimeout(() => {
    text.innerHTML = generateExcuse();
    text.style.opacity = '1';
  }, 300);
};

// 🚀 Inicialización cuando carga la página
window.onload = () => {
  const btn = document.querySelector(".btn-generar");
  
  // Generar primera excusa automáticamente
  displayExcuse();
  
  // Event listener para el botón
  btn.addEventListener("click", displayExcuse);
};
