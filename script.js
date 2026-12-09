// INFORMAÇÕES DO HELIOT
const nomePet = "HELIOT";

//STATUS DO HELIOT
let felicidade = 50;
let fome = 50;
let energia = 50;

//ESTADO DO HELIOT
let dormindo = false

//TEMPO

//ATUALIZAÇÃO VISUAL

const rosto = document.getElementById("rosto");

const barraFelicidade = document.getElementById("felicidade");

const barraFome = document.getElementById("fome");

const barraEnergia = document.getElementById("energia");

const mensagem = document.getElementById("mensagem");

const botaoComida = document.getElementById("comida");

const comidaAnimacao = document.getElementById("comida-animacao");

function atualizarRosto(){

    const media = (felicidade + (100 - fome) + energia) / 3;

    if(energia < 10){
        mudarRosto("•﹏•");
    }
    else if(media >= 70){
        mudarRosto("•ᴗ•");
    }
    else if(media < 35){
        mudarRosto("•︵•");
    }
    else{
        mudarRosto("•_•");
    }
}

function atualizarBarras(){
    barraFelicidade.value = felicidade;
    barraFome.value = fome;
    barraEnergia.value = energia;
}

function mudarRosto(novaExpressao){rosto.classList.add("mudando");

    setTimeout(function() {
        rosto.textContent = novaExpressao;
        rosto.classList.remove("mudando");},250);
}

function limitarStatus(){
    fome = Math.max(0, Math.min(100, fome));
    felicidade = Math.max(0, Math.min(100, felicidade));
    energia = Math.max(0, Math.min(100, energia));
}

function atualizarTudo(){
    limitarStatus();
    atualizarBarras();
    atualizarRosto();
}

//AÇÕES

function animarComida(){
    comidaAnimacao.textContent = "🍎";

    mudarRosto("•ᗜ•")

    setTimeout(function(){
        mudarRosto("•ᴗ•");
    }, 300);

    setTimeout(function(){
        mudarRosto("•ᗜ•");
    }, 600);
    
    setTimeout(function(){
        mudarRosto("•ᴗ•");
    }, 900);

    setTimeout(function(){
        comidaAnimacao.textContent = "";
        atualizarRosto();
    },1200);
}

botaoComida.addEventListener("click", function() {
    if (fome > 0){

        animarComida();

        fome -= 10;
        felicidade += 1;

        atualizarTudo();

    }
});

//INTERAÇÃO

//MINI-JOGO

//SALVAMENTO

//INICIAR

atualizarTudo();
