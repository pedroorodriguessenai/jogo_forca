let listapalavras = ["medicina", "escola", "russia", "ornitorrinco", "paralelepipedo", "otorrinolaringologista", "desfibrilador", "agua", "aviao", "caos", "yakisoba", "boxe", "corrupçao", "pneu", "pessego"];
let palavrasecreta;
let tentativas = 6;
let palavraoculta = [];
let letrasusadas = [];


let palavras = document.querySelector("#palavras");

let telaTentativas = document.querySelector("#vidas");
let telaDescartados = document.querySelector("#invalidos");
let campoDigito = document.querySelector("#campo-digito");
let btnTestar = document.querySelector("#btn-testar");
let statusMensagem = document.querySelector("#status");
let partesboneco = document.querySelectorAll(".parte");
let btnreiniciar = document.querySelector("#btn-reiniciar")

btnTestar.addEventListener("click", testarLetra);
btnreiniciar.addEventListener("click", iniciarjogo);

function iniciarjogo() {

    palavrasecreta = listapalavras[Math.floor(
        Math.random() * listapalavras.length
    )];

    tentativas = 6;
    palavraoculta = [];
    letrasusadas = [];

    for (let i = 0; i < palavrasecreta.length; i++) {
        palavraoculta.push("*");
    }

    palavras.innerHTML = palavraoculta.join(" ");
    telaTentativas.innerHTML = tentativas;
    telaDescartados.innerHTML = "";
    statusMensagem.innerHTML = "";
    campoDigito.value = "";

    btnTestar.disabled = false;
    campoDigito.disabled = false;

    campoDigito.focus();
    atualizarBoneco();
}

function atualizarBoneco() {

    for (let i = 0; i < partesboneco.length; i++) {

        if (i < tentativas) {
            partesboneco[i].style.opacity = "1";
        } else {
            partesboneco[i].style.opacity = "0";
        }

    }

}

function testarLetra() {
    let digito = campoDigito.value; //capturar o texto que o usuario digitar
    campoDigito.value = ""; //limpa a caixa de entrada logo apos pegar o valor
    campoDigito.focus(); //mantem o cursor piscando dentro da caixa de texto

    if (digito == "") {
        return; //se o usuario clicar em testar com o campo vazio o return interrompe a funcao
    }

    if (letrasusadas.includes(digito)) {
        statusMensagem.innerHTML = "Você já utilizou essa letra!";
        return;
    }

    letrasusadas.push(digito);
    statusMensagem.innerHTML = "";

    let encontrou = false;

    //fazer uma varredura no codigo de acesso para encontrar a senha
    for (let i = 0; i < palavrasecreta.length; i++) {
        if (palavrasecreta[i] == digito) {
            palavraoculta[i] = digito;
            encontrou = true;
        }
    }

    //se foi encontrado vamos atualizar a interface
    if (encontrou) {
        palavras.innerHTML = palavraoculta.join(" ") //pega a lista atualizada
    } else {
        tentativas--;
        telaTentativas.innerHTML = tentativas;
        telaDescartados.innerHTML += `${digito}`;

        atualizarBoneco();
    }

    //verificar a condicao de vitoria ou derrota
    if (tentativas == 0) {
        statusMensagem.innerHTML = `<p style="color: red;"><strong> VOCÊ PERDEU!</strong> A palavra era ${palavrasecreta}.</p>`;
        btnTestar.disabled = true;
        campoDigito.disabled = true;
    } else if (!palavraoculta.includes("*")) {
        statusMensagem.innerHTML = `<p style="color: green;"><strong> VOCÊ VENCEU!</strong> Você descobriu a palavra.</p>`;
        btnTestar.disabled = true;
        campoDigito.disabled = true;
    }
}
iniciarjogo();
