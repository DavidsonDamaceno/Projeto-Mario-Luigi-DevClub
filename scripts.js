console.log("Hello, world!");
/*
const-> constante, uma vez definida não pode ser alterada
let-> variável, pode ser alterada
var-> variável, pode ser alterada, escopo global
function-> função, bloco de código que pode ser chamado
if-> estrutura de controle, executa um bloco de código se a condição for verdadeira
for-> estrutura de repetição, executa um bloco de código enquanto a condição for verdadeira
while-> estrutura de repetição, executa um bloco de código enquanto a condição for verdadeira
switch-> estrutura de controle, executa um bloco de código dependendo do valor da variável
*/

const form = document.querySelector(".formulario");
const mascara = document.querySelector(".mascara-formulario");

function clique() {
    form.style.left = "50%";
    form.style.transform = "translateX(-50%)";
    mascara.style.visibility = "visible";
   
}

function fechar() { 
    form.style.left = "-300px";
    form.style.transform = "translateX(0)";
    mascara.style.visibility = "hidden";
   
}