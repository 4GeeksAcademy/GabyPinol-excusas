import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function () {

  //write your code here
  let who = ['Mi gato ', 'Una jirafa ', 'Mi abuela ', 'La policia ']
  let action = ['se orinó sobre ', 'se comió ', 'explotó ', 'rompió ']
  let what = ['mi tarea ', 'mis documentos ', 'mi teclado ', 'a mi tia ']
  let when = ['mientras estudiaba.', 'durante la misa.', 'a la madrugada.']

  let whoInd = Math.floor(Math.random() * who.length);

  let actionInd = Math.floor(Math.random() * action.length);

  let whatInd = Math.floor(Math.random() * what.length);

  let whenInd = Math.floor(Math.random() * when.length);

  let excusa = who[whoInd] + action[actionInd] + what[whatInd] + when[whenInd];

  this.document.getElementById("excusa").innerHTML = excusa;
};