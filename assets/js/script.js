const txtSaludo = document.getElementById("txtSaludo");
const btnSaludo = document.getElementById("btnSaludo");
const pSaludo = document.getElementById("pSaludo");

btnSaludo.addEventListener("click", () => {
  pSaludo.textContent = "¡Hola," + txtSaludo.value + "!";
});

const divEncender = document.getElementById("divEncender");
const btnEncender = document.getElementById("btnEncender");

btnEncender.addEventListener("click", () => {
  console.log(divEncender.style.backgroundColor);
  if (divEncender.style.backgroundColor == "gray") {
    divEncender.style.backgroundColor = "yellow";
  } else {
    divEncender.style.backgroundColor = "gray";
  }
});

const txtLorem = document.getElementById("txtLorem");
const btnGrande = document.getElementById("btnGrande");
const btnPeque = document.getElementById("btnPeque");

btnGrande.addEventListener("click", () => {
  const newFontSize = parseInt(txtLorem.style.fontSize) + 1;
  txtLorem.style.fontSize = newFontSize;
});
btnPeque.addEventListener("click", () => {
  const newFontSize = parseInt(txtLorem.style.fontSize) - 1;
  txtLorem.style.fontSize = newFontSize;
});

const inputPwd = document.getElementById("inputPwd");
const btnPwd = document.getElementById("btnPwd");
const pPwd = document.getElementById("pPwd");

btnPwd.addEventListener("click", () => {
  if (inputPwd.value.length < 8) {
    pPwd.textContent = "Demasiado corta!";
    pPwd.style.color = "rgb(255,0,0)";
  } else {
    pPwd.textContent = "Perfecto!";
    pPwd.style.color = "rgb(0,255,0)";
  }
});

const txtLista = document.getElementById("txtLista");
const btnLista = document.getElementById("btnLista");
const lista = document.getElementById("lista");

btnLista.addEventListener("click", () => {
  let newLi = document.createElement("li");
  newLi.innerText = txtLista.value;
  lista.appendChild(newLi);
});

const inputMirror = document.getElementById("inputMirror");
const txtMirror = document.getElementById("txtMirror");

inputMirror.addEventListener("input", () => {
  txtMirror.textContent = inputMirror.value;
});

const txtLogin = document.getElementById("txtLogin");
const pwdLogin = document.getElementById("pwdLogin");
const btnLogin = document.getElementById("btnLogin");

btnLogin.addEventListener("click", () => {
  if (txtLogin.value == "" || pwdLogin.value == "") {
    alert("¡Rellena todo!");
    Event.preventDefault();
  }
});
