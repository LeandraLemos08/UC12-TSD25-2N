const campoTarefa = document.querySelector("#campoTarefa");
const buttonAdd = document.querySelector("#buttonAdd");
const listaTarefas = document.querySelector("#listaTarefas");

buttonAdd.addEventListener("click", function () {

    const textoTarefa = campoTarefa.value.trim();

    if (textoTarefa === "") {
        return;
    }

    const card = document.createElement("div");
    card.classList.add("card");

    const texto = document.createElement("span");
    texto.classList.add("card__texto");
    texto.textContent = textoTarefa;

    const botaoExcluir = document.createElement("button");
    botaoExcluir.classList.add("button", "button--warning");
    botaoExcluir.textContent = "Excluir";

    botaoExcluir.addEventListener("click", function () {
        card.remove();
    });

    card.appendChild(texto);
    card.appendChild(botaoExcluir);

    listaTarefas.appendChild(card);

    campoTarefa.value = "";
});