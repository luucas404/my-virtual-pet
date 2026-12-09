// INFORMAÇÕES DO HELIOT
const nomePet = "HELIOT";

//STATUS DO HELIOT
let felicidade = 50;
let fome = 50;
let energia = 50;

//ESTADO DO HELIOT
let dormindo = false;
let carinhoDisponivel = true;
let intervaloSono = null;
let carinhoAtivo = false;
let temporizadorCarinho = null;

//TEMPO

//ATUALIZAÇÃO VISUAL

const rosto = document.getElementById("rosto");

const corpo = document.getElementById("corpo");

const barraFelicidade = document.getElementById("felicidade");

const barraFome = document.getElementById("fome");

const barraEnergia = document.getElementById("energia");

const mensagem = document.getElementById("mensagem");

const botaoComida = document.getElementById("comida");

const comidaAnimacao = document.getElementById("comida-animacao");

const botaoDormir = document.getElementById("dormir");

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

    const falasComida = [
        "Que gostoso slk!",
        "Tava brocado!",
        "Itadakimasu",
        "Hmmm Gostei",
        "Nham Nham"
    ];

    const falaAleatoria = Math.floor(Math.random() * falasComida.length);

    mensagem.textContent = falasComida[falaAleatoria];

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

function alterarSono(){
    if(dormindo === false){

        dormindo = true;

        if(energia < 100){
            intervaloSono = setInterval(function(){

                energia = Math.min(100, energia + 10);
                barraEnergia.value = energia;

                if(energia >= 100){
                    clearInterval(intervaloSono);
                    intervaloSono = null;
                }
            }, 30000);
        }

        mudarRosto("-_-");
        mensagem.textContent = "Zzz... Heliot está mimindo."
        mensagem.style.fontStyle = "italic";
        mensagem.style.color = "#b99aff"

        document.getElementById("corpo").style.backgroundColor = "#247ba0"
    }
    else{

        dormindo = false;

        clearInterval(intervaloSono);
        intervaloSono = null;

        mudarRosto("•ᴗ•")
        
        const falaAcordar = [
            "Bom diaaaaa!",
            "Que sono bom slk",
            "Nossa sonhei que tava Rico",
            "Bateria 100% ou quase..."
        ];

        const falaAleatoria = Math.floor(Math.random() * falaAcordar.length);

        mensagem.textContent = falaAcordar[falaAleatoria];

        mensagem.style.fontStyle = "";
        mensagem.style.color = "";

        document.getElementById("corpo").style.backgroundColor = "#35a8d8"

        setTimeout(function(){
            atualizarRosto();
        }, 2000);
    }
}

function darCarinho(){
    if(dormindo === true){
        return;
    }
        
    const falasCarinho = [
        "Hehe Que gostoso!",
        "Hihihi",
        "To curtindo!",
        "Continua",
        "Assim, isso",
        "..."
    ];

    const falaAleatoria = Math.floor(Math.random() * 
    falasCarinho.length);

    mensagem.textContent = falasCarinho[falaAleatoria];

    if(carinhoDisponivel === true){

        felicidade = Math.min(100, felicidade + 3);
        carinhoDisponivel = false;

        setTimeout(function(){
            
            carinhoDisponivel = true;
        }, 60000);
    }

    limitarStatus();
    atualizarBarras();


    mudarRosto("≧ᴗ≦");
}

botaoDormir.addEventListener("click", alterarSono);

botaoComida.addEventListener("click", function() {
    if (fome > 0 && dormindo === false){

        animarComida();

        fome -= 10;
        felicidade += 1;

        atualizarTudo();

    }
});

function iniciarCarinho(event){
    if(dormindo === true || carinhoAtivo === true){
        return;
    }

    carinhoAtivo = true;

    darCarinho();
}

function pararCarinho(){
    if(carinhoAtivo === false){
        return;
    }

    carinhoAtivo = false;

    clearTimeout(temporizadorCarinho);

    temporizadorCarinho = setTimeout(function(){
        if(carinhoAtivo === false && dormindo === false){
            mudarRosto("•ᴗ•");

            setTimeout(function(){
                atualizarRosto();
            }, 1000);
        }
    }, 1200);
}

corpo.addEventListener("pointerenter", function(event){
    if(event.pointerType === "mouse"){
        iniciarCarinho();
    }
});

corpo.addEventListener("pointerleave", function(event){
    if(event.pointerType === "mouse"){
        pararCarinho();
    }
});

corpo.addEventListener("pointerdown", function(event){
    if(event.pointerType === "touch"){
        iniciarCarinho(event);
    }
});

document.addEventListener("pointerup", pararCarinho);
document.addEventListener("pointercancel", pararCarinho);

//INTERAÇÃO

//MINI-JOGO

//SALVAMENTO

//INICIAR

atualizarTudo();
    temporizadorCarinho = setTimeout(function(){
        if(carinhoAtivo === false && dormindo === false){
            mudarRosto("•ᴗ•");

            setTimeout(function(){
                atualizarRosto();
            }, 1000);
        }
    }, 1200);
}

corpo.addEventListener("pointerenter", function(event){
    if(event.pointerType === "mouse"){
        iniciarCarinho();
    }
});

corpo.addEventListener("pointerleave", function(event){
    if(event.pointerType === "mouse"){
        pararCarinho();
    }
});

corpo.addEventListener("pointerdown", iniciarCarinho);

document.addEventListener("pointerup", pararCarinho);
document.addEventListener("pointercancel", pararCarinho);

//INTERAÇÃO

//MINI-JOGO

//SALVAMENTO

//INICIAR

atualizarTudo();

//INICIAR

atualizarTudo();
