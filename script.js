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
let intervaloTempo = null;
let animacaoAtiva = false;
let temporizadorMensagem = null;


//ATUALIZAÇÃO DO HELIOT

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

    if(dormindo === true){
        mudarRosto("-_-");
        return;
    }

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

    salvarJogo();
}

function mudarRosto(novaExpressao){rosto.classList.add("mudando");

    setTimeout(function() {
        rosto.textContent = novaExpressao;
        rosto.classList.remove("mudando");},250);
}

function mostrarMensagem(texto){
    mensagem.textContent = texto;

    clearTimeout(temporizadorMensagem);

    temporizadorMensagem = setTimeout(function(){

        if(dormindo === false){
            mensagem.textContent = "";
            mensagem.style.fontStyle = "";
            mensagem.style.color = "";
        }
    }, 4000);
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

//AÇÕES DO HELIOT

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

    mostrarMensagem(falasComida[falaAleatoria]);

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
};

function alterarSono(){
    if(dormindo === false){

        dormindo = true;

        salvarJogo();

        clearTimeout(temporizadorCarinho);
        temporizadorCarinho = null;
        carinhoAtivo = false;

        if(energia < 100){
            intervaloSono = setInterval(function(){

                energia = Math.min(100, energia + 10);
                atualizarBarras();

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

        salvarJogo();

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

        mostrarMensagem(falaAcordar[falaAleatoria]);

        mensagem.style.fontStyle = "";
        mensagem.style.color = "";

        document.getElementById("corpo").style.backgroundColor = "#35a8d8"

        setTimeout(function(){
            atualizarRosto();
        }, 2000);
    }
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

//INTERAÇÃO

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

    mostrarMensagem(falasCarinho[falaAleatoria]);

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

function iniciarCarinho(event){

    if(dormindo === true || carinhoAtivo === true){
        return;
    }

    clearTimeout(temporizadorCarinho);
    temporizadorCarinho = null;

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

            temporizadorCarinho = setTimeout(function(){

                if(carinhoAtivo === false && dormindo === false){
                    atualizarRosto();
                }

            }, 1000);
        }

    }, 1200);
}

corpo.addEventListener("pointerenter", function(event){

    if(event.pointerType === "mouse"){
        iniciarCarinho(event);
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

document.addEventListener("pointermove", function(event){

    if(event.pointerType !== "touch" || event.buttons === 0){
        return;
    }

    const area = corpo.getBoundingClientRect();

    const dentroDoCorpo =
        event.clientX >= area.left &&
        event.clientX <= area.right &&
        event.clientY >= area.top &&
        event.clientY <= area.bottom;

    if(dentroDoCorpo){
        iniciarCarinho(event);
    }
    else{
        pararCarinho();
    }

});

document.addEventListener("pointerup", pararCarinho);
document.addEventListener("pointercancel", pararCarinho);

//MINI-JOGO

const botaoBrincar = document.getElementById("brincar");

const minijogo = document.getElementById("minigame");

const areaJogo = document.getElementById("areajogo");

const alvo = document.getElementById("alvo");

const pontuacao = document.getElementById("pontuacao");

const mensagemJogo = document.getElementById("mensagemjogo");

let jogoAtivo = false;
let pontosJogo = 0;
let tempoAlvo = null;

function iniciarJogo() {
    jogoAtivo = true;
    pontosJogo = 0;

    botaoBrincar.textContent = "Parar";
    minijogo.style.display = "block";

    pontuacao.textContent = "Pontos: 0";
    mensagemJogo.textContent = "";

    mostrarAlvo();
}

function mostrarAlvo() {
    if (jogoAtivo === false) return;

    let tempo;

    if (pontosJogo < 5) {
        tempo = 5000;
    } else if (pontosJogo < 10) {
        tempo = 3000;
    } else if (pontosJogo < 20) {
        tempo = 1500;
    } else {
        tempo = 600;
    }

    alvo.style.display = "block";

    const maxX = areaJogo.clientWidth - alvo.offsetWidth;

    const maxY = areaJogo.clientHeight - alvo.offsetHeight;

    alvo.style.left = Math.random() * maxX + "px";
    alvo.style.top = Math.random() * maxY + "px";

    tempoAlvo = setTimeout(function() {
        finalizarJogo();
    }, tempo);
}

function acertarAlvo() {
    if (jogoAtivo === false) return;

    clearTimeout(tempoAlvo);

    pontosJogo++;
    felicidade = Math.min(100, felicidade + 1);

    atualizarTudo();

    pontuacao.textContent = "Pontos: " + pontosJogo;

    if (pontosJogo >= 50) {
        finalizarJogo(true);
    } else {
        mostrarAlvo();
    }
}

function finalizarJogo(vitoria = false) {
    jogoAtivo = false;

    clearTimeout(tempoAlvo);
    alvo.style.display = "none";

    botaoBrincar.textContent = "Brincar novamente";

    if (vitoria) {
        mensagemJogo.textContent = "Você acertou todos! Heliot está feliz!";
    } else {
        mensagemJogo.textContent = "Fim de jogo! Você fez " + pontosJogo + " pontos.";
    }
}

alvo.addEventListener("click", function(event) {
    event.stopPropagation();
    acertarAlvo();
});

areaJogo.addEventListener("click", function() {
    if (jogoAtivo === true) {
        finalizarJogo();
    }
});

botaoBrincar.addEventListener("click", function() {
    if (jogoAtivo === true) {
        finalizarJogo();
    } else {
        iniciarJogo();
    }
});

//TEMPO

function passarTempo(){

    fome += 5;

    if(dormindo === false){
        felicidade -= 1;
        energia -= 1;
    }

    atualizarTudo();
}

function piscar() {

    if (dormindo || carinhoAtivo || jogoAtivo || comidaAnimacao.textContent !== ""){
        return;
    }

    const rostoAtual = rosto.textContent;

    rosto.textContent = "-_-";

    setTimeout(function() {
        if (
            !dormindo &&
            !carinhoAtivo &&
            !jogoAtivo &&
            comidaAnimacao.textContent === ""
        ) {
            rosto.textContent = rostoAtual;
        }
    }, 200);
}

function agendarPiscada(){

    const intervalo = Math.random() * 4000 + 3000;

    setTimeout(function(){
        piscar();
        agendarPiscada();
    }, intervalo);
}

//SALVAMENTO

function salvarJogo(){

    const dados = {
        felicidade: felicidade,
        fome: fome,
        energia: energia,
        dormindo: dormindo,
        ultimoAcesso: Date.now()
    };

    localStorage.setItem("heliot", JSON.stringify(dados));
}
function carregarJogo() {

    const dadosSalvos = localStorage.getItem("heliot");

    if (dadosSalvos !== null) {
        const dados = JSON.parse(dadosSalvos);

        felicidade = dados.felicidade;
        fome = dados.fome;
        energia = dados.energia;
        dormindo = dados.dormindo ?? false;

        const tempoFora = Date.now() - dados.ultimoAcesso;

        if (dormindo === true) {
            const ciclosSono = Math.floor(tempoFora / 30000);
            const minutosFora = Math.floor(tempoFora / 60000);

            energia += ciclosSono * 10;
            fome += minutosFora * 5;
        } 
        else {
            const minutosFora = Math.floor(tempoFora / 60000);

            fome += minutosFora;
            felicidade -= minutosFora;
            energia -= minutosFora;
        }
    }

    atualizarTudo();

    if (dormindo === true) {
        mudarRosto("-_-");
        mensagem.textContent = "Zzz... Heliot está mimindo.";
        mensagem.style.fontStyle = "italic";
        mensagem.style.color = "#b99aff";
        corpo.style.backgroundColor = "#247ba0";

        if (energia < 100) {
            intervaloSono = setInterval(function() {
                energia = Math.min(100, energia + 10);
                atualizarTudo();

                if (energia >= 100) {
                    clearInterval(intervaloSono);
                    intervaloSono = null;
                }
            }, 30000);
        }
    }
}

//INICIACAO DO HELIOT

agendarPiscada();

carregarJogo();

intervaloTempo = setInterval(passarTempo, 60000);
