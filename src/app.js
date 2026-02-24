import "bootstrap";
import "./style.css";
window.onload = () => {
  const btn = document.querySelector(".btn-generar");

  const text = document.getElementById("excusa")
  const who = ['The dog', 'My grandma', 'The mailman', 'My bird'];
  const action = ['ate', 'peed', 'crushed', 'broke'];
  const what = ['my homework', 'my phone', 'the car'];
  const when = ['before the class', 'when I was sleeping', 'while I was exercising', 'during my lunch', 'while I was praying'];
  const generateExcuse = () => {
    return `${getRandomElement(who)} ${getRandomElement(action)} ${getRandomElement(what)} ${getRandomElement(when)}`;
  };
  const getRandomElement = array => {
    return array[Math.floor(Math.random() * array.length)];
  };
  const displayExcuse = () => {
    const text = document.getElementById("excusa");

    // Fade-out
    text.style.opacity = '0';

    setTimeout(() => {
      text.innerHTML = generateExcuse();
      // Fade-in
      text.style.opacity = '1';
    }, 300);
  };
  text.innerHTML = generateExcuse()
  btn.addEventListener("click", displayExcuse);

}

