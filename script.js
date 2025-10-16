document.addEventListener('DOMContentLoaded', function () {
    const botaoSimples = document.getElementById('botao-simples');
    const resultadoClick = document.getElementById('resultado-click');

    botaoSimples.addEventListener('click', function () {
        resultadoClick.textContent = "Você clicou no botão! Evento 'click' foi disparado.";
        resultadoClick.classList.add('pulsar'); 
    });

    const botaoContador = document.getElementById('botao-contador');
    let contador = 0;

    botaoContador.addEventListener('click', function () {
        contador++;
        botaoContador.textContent = `Contador: ${contador}`;
        if (contador > 1) {
            resultadoClick.textContent = `Você clicou ${contador} vezes!`;
        } else {
            resultadoClick.textContent = `Você clicou ${contador} vez!`;
        }
    });



const areaMouse = document.getElementById("area-mouse");
const resultadoMouse = document.getElementById("resultado-mouse");

// QUANDO O MOUSE ENTRAR NA ÁREA
areaMouse.addEventListener('mouseover', function(){
    resultadoMouse.textContent = "Mouse entrou na área"
    areaMouse.style.backgroundColor = "#bee3f8"
});


// QUANDO O MOUSE SAIR DA ÁREA 
areaMouse.addEventListener('mouseout', function(){
    resultadoMouse.textContent = "Mouse saiu da área"
    areaMouse.style.backgroundColor = "#e2e9f0"
});

// QUANDO MOVIMENTAR O MOUSE
areaMouse.addEventListener('mousemove', function(evento){
   const x = evento.offsetX;
   const y = evento.offsetY;

   resultadoMouse.textContent = `Mouse movendo em X: ${x}, Y: ${y}`
});

// EVENTO DISPARADO QUANDO UMA TECLA É SOLTA
const inputTexto = document.getElementById("input-texto");
const resultadoTeclado = document.getElementById("resultado-teclado");

inputTexto.addEventListener('keyup', function(evento){
    const textoDigitado = evento.target.value;
    const tecla = evento.key;

  resultadoTeclado.innerHTML =` 
  Voce digitou: "<strong>${textoDigitado}</strong>" <br> 
  Última tecla:" ${tecla}
  `
});

// EVENTO PARA DETECTAR TECLA ENTER
inputTexto.addEventListener('keydown', function(evento){

    if(evento.key === "Enter"){
        resultadoTeclado.textContent = "Você pressionou o ENTER!!!"
    }
});
    
});
