import "bootstrap";
import "./style.css";
window.onload = () => {
  const btn = document.querySelector(".btn-generar");

    const text = document.getElementById("excusa")
    let who = ['The dog', 'My grandma', 'The mailman', 'My bird'];
    let action = ['ate', 'peed', 'crushed', 'broke'];
    let what = ['my homework', 'my phone', 'the car'];
    let when = ['before the class', 'when I was sleeping', 'while I was exercising', 'during my lunch', 'while I was praying'];
  
    const generateRandomNumber = array => Math.floor(Math.random() * array.length);
    const randomNumberWho = generateRandomNumber(who);
    const randomNumberAction = generateRandomNumber(action);
    const randomNumberWhat = generateRandomNumber(what);
    const randomNumberWhen = generateRandomNumber(when);

    const excuse = `${who[randomNumberWho]} ${action[randomNumberAction]} ${what[randomNumberWhat]} ${when[randomNumberWhen]}`;
    text.innerHTML= excuse;
  
  btn.addEventListener("click" , ()=>{location.reload()});

}
