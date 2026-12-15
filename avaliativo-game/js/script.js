const palavras = [
    { palavra: "JAVASCRIPT", dica: "Linguagem que dá vida às páginas" },
    { palavra: "NAVEGADOR", dica: "Programa que abre sites" },
    { palavra: "VARIAVEL", dica: "Guarda um valor na memória" },
    { palavra: "FUNCAO", dica: "Bloco de código que pode ser chamado várias vezes" },
    { palavra: "ELEMENTO", dica: "Cada tag do HTML vira um..." },
    { palavra: "SELETOR", dica: "Usado no CSS para escolher elementos" },
    { palavra: "EVENTO", dica: "Um clique, por exemplo" },
    { palavra: "CLASSE", dica: "Nome que aplicamos nos elementos para estilizá-los" }
];

const MAX_ERROS = 6;
const LETRAS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

let palavraSecreta = "";
let letrasCorretas = [];
let letrasErradas = [];
let jogoAcabou = false;

const elDica = document.querySelector("#dica");
const elPalavra = document.querySelector("#palavra");
const elContadorErros = document.querySelector("#contadorErros");
const elMaxErros = document.querySelector("#maxErros");
const elLetrasErradas = document.querySelector("#letrasErradas");
const elMensagem = document.querySelector("#mensagem");
const elTeclado = document.querySelector("#teclado");
const botaoReiniciar = document.querySelector("#botaoReiniciar");
const partesDoBoneco = document.querySelectorAll(".forca__parte");

function criarTeclado() {
    elTeclado.textContent = "";

    for (const letra of LETRAS) {
        const botao = document.createElement("button");
        botao.classList.add("tecla");
        botao.type = "button";
        botao.textContent = letra;
        botao.dataset.letra = letra;

        botao.addEventListener("click", () => {
            tentarLetra(letra);
        });

        elTeclado.appendChild(botao);
    }
}

function atualizarPalavra() {
    const exibicao = palavraSecreta
        .split("")
        .map((letra) => (letrasCorretas.includes(letra) ? letra : "_"))
        .join(" ");

    elPalavra.textContent = exibicao;
}

function atualizarErros() {
    elContadorErros.textContent = letrasErradas.length;
    elLetrasErradas.textContent = letrasErradas.length > 0 ? letrasErradas.join(", ") : "-";

    partesDoBoneco.forEach((parte, indice) => {
        if (indice < letrasErradas.length) {
            parte.classList.add("forca__parte--visivel");
        } else {
            parte.classList.remove("forca__parte--visivel");
        }
    });
}

function desativarTeclado() {
    elTeclado.querySelectorAll(".tecla").forEach((tecla) => {
        tecla.disabled = true;
    });
}

function verificarFimDeJogo() {
    const ganhou = palavraSecreta
        .split("")
        .every((letra) => letrasCorretas.includes(letra));

    if (ganhou) {
        jogoAcabou = true;
        elMensagem.textContent = "Parabéns, você venceu!";
        elMensagem.classList.add("mensagem--vitoria");
        desativarTeclado();
    } else if (letrasErradas.length >= MAX_ERROS) {
        jogoAcabou = true;
        elMensagem.textContent = `Você perdeu! A palavra era ${palavraSecreta}.`;
        elMensagem.classList.add("mensagem--derrota");
        desativarTeclado();
    }
}

function tentarLetra(letra) {
    if (jogoAcabou) {
        return;
    }

    const tecla = elTeclado.querySelector(`[data-letra="${letra}"]`);

    if (tecla.disabled) {
        return;
    }

    tecla.disabled = true;

    if (palavraSecreta.includes(letra)) {
        letrasCorretas.push(letra);
        tecla.classList.add("tecla--certa");
    } else {
        letrasErradas.push(letra);
        tecla.classList.add("tecla--errada");
    }

    atualizarPalavra();
    atualizarErros();
    verificarFimDeJogo();
}

function iniciarJogo() {
    const sorteada = palavras[Math.floor(Math.random() * palavras.length)];

    palavraSecreta = sorteada.palavra;
    letrasCorretas = [];
    letrasErradas = [];
    jogoAcabou = false;

    elDica.textContent = sorteada.dica;
    elMaxErros.textContent = MAX_ERROS;
    elMensagem.textContent = "";
    elMensagem.classList.remove("mensagem--vitoria", "mensagem--derrota");

    criarTeclado();
    atualizarPalavra();
    atualizarErros();
}

botaoReiniciar.addEventListener("click", iniciarJogo);

document.addEventListener("keydown", (evento) => {
    const letra = evento.key.toUpperCase();

    if (LETRAS.includes(letra) && letra.length === 1) {
        tentarLetra(letra);
    }
});

iniciarJogo();