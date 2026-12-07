// SELEÇÃO DOS ELEMENTOS
const perfil = document.querySelector("#perfil");
const apresentacao = document.querySelector("#apresentacao");
const campo = document.querySelector("#novaApresentacao");
const aviso = document.querySelector("#aviso");

const botaoAtualizar = document.querySelector("#botaoAtualizar");
const botaoTema = document.querySelector("#botaoTema");
const botaoAumentar = document.querySelector("#aumentarFonte");
const botaoDiminuir = document.querySelector("#diminuirFonte");

// TAMANHO ATUAL DA FONTE (em px), guardado numa variável
let tamanhoFonte = 18;
const TAMANHO_MINIMO = 12;
const TAMANHO_MAXIMO = 32;

// ATUALIZAR O TEXTO DE APRESENTAÇÃO
botaoAtualizar.addEventListener("click", () => {
    const novoTexto = campo.value.trim();

    // Campo vazio (ou só espaços): não atualiza
    if (novoTexto === "") {
        aviso.textContent = "Digite um texto antes de atualizar.";
        return;
    }

    apresentacao.textContent = novoTexto;
    aviso.textContent = "";
    campo.value = "";
});

// ALTERNAR TEMA CLARO / ESCURO
botaoTema.addEventListener("click", () => {
    perfil.classList.toggle("escuro");
});

// DESAFIO EXTRA: AUMENTAR E DIMINUIR A FONTE
botaoAumentar.addEventListener("click", () => {
    if (tamanhoFonte < TAMANHO_MAXIMO) {
        tamanhoFonte += 2;
        apresentacao.style.fontSize = `${tamanhoFonte}px`;
    }
});

botaoDiminuir.addEventListener("click", () => {
    if (tamanhoFonte > TAMANHO_MINIMO) {
        tamanhoFonte -= 2;
        apresentacao.style.fontSize = `${tamanhoFonte}px`;
    }
});