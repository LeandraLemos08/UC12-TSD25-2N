const categorias = {
    livres: "Cursos Livres",
    tecnicos: "Cursos Técnicos",
    graduacao: "Graduação",
    mba: "MBA",
    aprendiz: "Jovem Aprendiz"
};

const imagensCategorias = {
    livres: "curso-livres.jpg",
    tecnicos: "curso-tecnicos.jpg",
    graduacao: "curso-graduacao.jpg",
    mba: "curso-mba.jpg",
    aprendiz: "curso-aprendiz.jpg"
};

const iconesCategorias = {
    livres: "icone-livres.svg",
    tecnicos: "icone-tecnicos.svg",
    graduacao: "icone-graduacao.svg",
    mba: "icone-mba.svg",
    aprendiz: "icone-aprendiz.svg"
};

const cursos = [
    {
        id: "tecnico-administracao",
        nome: "Técnico em Administração",
        categoria: "tecnicos",
        modalidade: "Presencial e EAD",
        resumo: "Formação nas rotinas administrativas, financeiras e de pessoal das organizações.",
        destaque: true
    },
    {
        id: "tecnico-guia-turismo",
        nome: "Técnico em Guia de Turismo",
        categoria: "tecnicos",
        modalidade: "Presencial",
        resumo: "Formação para conduzir visitantes e apresentar a história, a cultura e os atrativos de uma região.",
        destaque: false
    },
    {
        id: "graduacao-marketing",
        nome: "Tecnologia em Marketing",
        categoria: "graduacao",
        modalidade: "Presencial",
        resumo: "Graduação tecnológica focada em estratégia de marca, comunicação e relacionamento com o cliente.",
        destaque: true
    },
    {
        id: "graduacao-processos-gerenciais",
        nome: "Tecnologia em Processos Gerenciais",
        categoria: "graduacao",
        modalidade: "Presencial",
        resumo: "Graduação tecnológica voltada à gestão de processos, equipes e resultados.",
        destaque: false
    },
    {
        id: "mba-lideranca",
        nome: "MBA em Liderança, Gestão de Equipes e People Analytics",
        categoria: "mba",
        modalidade: "Presencial",
        resumo: "Especialização para quem lidera pessoas e quer tomar decisões com apoio de dados.",
        destaque: true
    },
    {
        id: "livre-fotografia",
        nome: "Fotografia Digital com Photoshop",
        categoria: "livres",
        modalidade: "Presencial",
        resumo: "Curso livre sobre captura de imagens e tratamento fotográfico.",
        destaque: true
    },
    {
        id: "livre-massagem",
        nome: "Massagem",
        categoria: "livres",
        modalidade: "Presencial",
        resumo: "Curso livre de técnicas de massagem para atuação na área de bem-estar.",
        destaque: false
    },
    {
        id: "livre-confeiteiro",
        nome: "Confeiteiro",
        categoria: "livres",
        modalidade: "Presencial",
        resumo: "Curso livre de preparo de bolos, recheios e coberturas.",
        destaque: false
    },
    {
        id: "livre-cozinheiro",
        nome: "Cozinheiro",
        categoria: "livres",
        modalidade: "Presencial",
        resumo: "Curso livre de técnicas básicas de cozinha e preparo de pratos.",
        destaque: false
    },
    {
        id: "livre-capilar",
        nome: "Hidratação e Reconstrução Capilar",
        categoria: "livres",
        modalidade: "Presencial",
        resumo: "Curso livre sobre técnicas de tratamento capilar.",
        destaque: false
    },
    {
        id: "livre-logica-programacao",
        nome: "Lógica da Programação",
        categoria: "livres",
        modalidade: "Presencial",
        resumo: "Curso livre de introdução ao raciocínio lógico e aos fundamentos da programação.",
        destaque: false
    },
    {
        id: "aprendiz-vendas",
        nome: "Aprendizagem Profissional de Qualificação em Serviços de Vendas",
        categoria: "aprendiz",
        modalidade: "Presencial",
        resumo: "Programa de aprendizagem profissional para jovens, com foco na área de vendas.",
        destaque: false
    }
];

const unidades = [
    {
        nome: "Senac Lindóia",
        imagem: "unidade-lindoia.jpg",
        cidade: "Porto Alegre",
        endereco: "Av. Assis Brasil, 3522, Jardim Lindóia, CEP 91010-003",
        telefone: "(51) 3376-6661",
        whatsapp: "(51) 3376-6087",
        horarios: ["Seg a Sex: 10h às 20h", "Sáb: 10h às 14h"],
        obs: "O site oficial traz dois horários para o sábado. Confirme antes de ir.",
        pagina: "https://www.senacrs.com.br/escola/6870a08b-4b4f-4ded-ac9b-f11687e6e133"
    },
    {
        nome: "Senac Tech",
        imagem: "unidade-tech.jpg",
        cidade: "Porto Alegre",
        endereco: "Av. Venâncio Aires, 93, Cidade Baixa, CEP 90040-191",
        telefone: "(51) 3288-7750",
        whatsapp: "(51) 3376-5758",
        horarios: ["Seg a Sex: 8h30 às 20h"],
        obs: "",
        pagina: "https://www.senacrs.com.br/escola/0c66d3f4-b207-49b9-85a7-b870952834b6"
    },
    {
        nome: "Senac Distrito Criativo",
        imagem: "unidade-distrito-criativo.jpg",
        cidade: "Porto Alegre",
        endereco: "Cristóvão Colombo, 545 (Prédio 02), Floresta, CEP 90560-003",
        telefone: "(51) 3376-6882",
        whatsapp: "(51) 3376-5682",
        horarios: ["Seg a Sex: 8h às 22h", "Sáb: 9h às 12h"],
        obs: "",
        pagina: "https://www.senacrs.com.br/escola/8ca9e0ba-6659-45f6-b22b-ce55558abbae"
    },
    {
        nome: "Senac Caxias do Sul",
        imagem: "unidade-caxias-do-sul.jpg",
        cidade: "Caxias do Sul",
        endereco: "Av. Júlio de Castilhos, 3638, Cinquentenário, CEP 95010-002",
        telefone: "(54) 3225-1666",
        whatsapp: "(54) 2018-2500",
        horarios: ["Seg a Sex: 8h às 22h", "Sáb: 8h às 12h"],
        obs: "",
        pagina: "https://www.senacrs.com.br/escola/8f843857-fa29-4b6c-b307-a4fca3aa0456"
    },
    {
        nome: "Senac Pelotas",
        imagem: "unidade-pelotas.jpg",
        cidade: "Pelotas",
        endereco: "Rua Dom Pedro II, 901, Centro, CEP 96010-300",
        telefone: "(53) 2018-1822",
        whatsapp: "(53) 2018-1822",
        horarios: ["Seg a Sex: 8h às 22h", "Sáb: 8h às 12h"],
        obs: "",
        pagina: "https://www.senacrs.com.br/escola/cdbb6fe7-fdc7-4388-8bf6-03ae01d1675f"
    },
    {
        nome: "Senac Gramado",
        imagem: "unidade-gramado.jpg",
        cidade: "Gramado",
        endereco: "Av. das Hortênsias, 516, Planalto, CEP 95670-150",
        telefone: "(54) 3286-4445",
        whatsapp: "(54) 2018-1638",
        horarios: ["Seg a Sex: 8h às 20h"],
        obs: "",
        pagina: "https://www.senacrs.com.br/escola/d45211df-89b2-4534-a228-a24565f108d9"
    },
    {
        nome: "Senac Santa Maria",
        imagem: "unidade-santa-maria.jpg",
        cidade: "Santa Maria",
        endereco: "Professor Braga, 60, Centro, CEP 97015-530",
        telefone: "(55) 2018-1260",
        whatsapp: "(55) 2018-2500",
        horarios: ["Seg a Sex: 8h às 22h", "Sáb: 8h às 12h"],
        obs: "O site oficial traz outro horário em um trecho da página. Confirme antes de ir.",
        pagina: "https://www.senacrs.com.br/escola/a4c47913-58d9-4b4d-b030-b92df3d0b86d"
    },
    {
        nome: "Senac Passo Fundo",
        imagem: "unidade-passo-fundo.jpg",
        cidade: "Passo Fundo",
        endereco: "Sete de Setembro, 1045, Centro, CEP 99010-122",
        telefone: "(54) 3142-0030",
        whatsapp: "(54) 3142-0046",
        horarios: ["Seg a Sex: 8h às 22h", "Sáb: 8h às 12h"],
        obs: "",
        pagina: "https://www.senacrs.com.br/escola/46161627-cd30-4b04-ab3e-462c4099e0bc"
    }
];

const raiz = document.body.dataset.raiz || "";

const parametros = new URLSearchParams(window.location.search);

function normalizar(texto) {
    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
}

function somenteDigitos(texto) {
    return texto.replace(/\D/g, "");
}

function criar(tag, classes, texto) {
    const elemento = document.createElement(tag);

    if (classes) {
        elemento.className = classes;
    }

    if (texto) {
        elemento.textContent = texto;
    }

    return elemento;
}

function criarIcone(arquivo, classes) {
    const icone = document.createElement("img");
    icone.className = classes || "icone icone--pequeno";
    icone.src = `${raiz}assets/icons/${arquivo}`;
    icone.alt = "";
    return icone;
}

function criarImagem(arquivo, alt) {
    const imagem = document.createElement("img");
    imagem.src = `${raiz}assets/images/${arquivo}`;
    imagem.alt = alt;
    imagem.loading = "lazy";
    return imagem;
}

function criarRotulo(arquivoIcone, texto) {
    const rotulo = criar("p", "card-unidade__rotulo");
    rotulo.appendChild(criarIcone(arquivoIcone));
    rotulo.append(texto);
    return rotulo;
}

function atualizarUrl(url) {
    try {
        history.pushState(null, "", url);
    } catch (erro) {
    }
}

const menuToggle = document.querySelector("#menuToggle");
const menuPainel = document.querySelector("#menuPainel");

if (menuToggle && menuPainel) {
    menuToggle.addEventListener("click", () => {
        const aberto = menuPainel.classList.toggle("menu-painel--aberto");

        menuToggle.setAttribute("aria-expanded", aberto);
        menuToggle.querySelector(".sr-only").textContent = aberto ? "Fechar menu" : "Abrir menu";
    });
    document.addEventListener("keydown", (evento) => {
        if (evento.key === "Escape" && menuPainel.classList.contains("menu-painel--aberto")) {
            menuToggle.click();
            menuToggle.focus();
        }
    });
}

function criarCardCurso(curso) {
    const card = criar("article", "card-curso");
    const figura = criar("figure", "card-curso__imagem");
    figura.appendChild(criarImagem(imagensCategorias[curso.categoria], `Imagem ilustrativa do curso ${curso.nome}`));
    card.appendChild(figura);

    const selo = criar("span", "selo");
selo.appendChild(criarIcone(iconesCategorias[curso.categoria], "icone icone--pequeno"));
selo.append(categorias[curso.categoria]);
card.appendChild(selo);
    card.appendChild(criar("h3", "card-curso__titulo", curso.nome));
    card.appendChild(criar("p", "card-curso__resumo", curso.resumo));
    card.appendChild(criar("p", "card-curso__meta", curso.modalidade));

    const link = criar("a", "botao botao--contorno botao--pequeno", "Ver detalhes");
    link.href = `${raiz}paginas/cursos.html?curso=${curso.id}`;
    link.dataset.curso = curso.id;
    link.setAttribute("aria-label", `Ver detalhes do curso ${curso.nome}`);
    card.appendChild(link);

    return card;
}

function criarCardUnidade(unidade) {
    const card = criar("article", "card-unidade");
    const figura = criar("figure", "card-unidade__imagem");
     figura.appendChild(criarImagem(unidade.imagem, `Fachada da unidade ${unidade.nome}`));
     card.appendChild(figura);

    const cabecalho = criar("header", "card-unidade__cabecalho");
    cabecalho.appendChild(criar("span", "selo", unidade.cidade));
    cabecalho.appendChild(criar("h3", "card-unidade__nome", unidade.nome));
    card.appendChild(cabecalho);

    const blocoEndereco = criar("div");
    blocoEndereco.appendChild(criarRotulo("icone-localizacao.svg", "Endereço"));
    blocoEndereco.appendChild(criar("address", "card-unidade__endereco", unidade.endereco));
    card.appendChild(blocoEndereco);

    const blocoContato = criar("div");
    blocoContato.appendChild(criarRotulo("icone-telefone.svg", "Contato"));
    const listaContato = criar("ul", "card-unidade__lista");

    const itemTelefone = criar("li");
    const linkTelefone = criar("a", "", `Telefone: ${unidade.telefone}`);
    linkTelefone.href = `tel:+55${somenteDigitos(unidade.telefone)}`;
    itemTelefone.appendChild(linkTelefone);
    listaContato.appendChild(itemTelefone);

    const itemWhatsapp = criar("li");
    const linkWhatsapp = criar("a", "", `WhatsApp: ${unidade.whatsapp}`);
    linkWhatsapp.prepend(criarIcone("icone-whatsapp.svg"));
    linkWhatsapp.href = `https://wa.me/55${somenteDigitos(unidade.whatsapp)}`;
    linkWhatsapp.target = "_blank";
    linkWhatsapp.rel = "noopener noreferrer";
    itemWhatsapp.appendChild(linkWhatsapp);
    listaContato.appendChild(itemWhatsapp);

    blocoContato.appendChild(listaContato);
    card.appendChild(blocoContato);

    const blocoHorario = criar("div");
    blocoHorario.appendChild(criarRotulo("icone-relogio.svg", "Horário de atendimento"));
    const listaHorarios = criar("ul", "card-unidade__lista");

    unidade.horarios.forEach((horario) => {
        listaHorarios.appendChild(criar("li", "", horario));
    });

    blocoHorario.appendChild(listaHorarios);

    if (unidade.obs) {
        blocoHorario.appendChild(criar("p", "card-unidade__obs", unidade.obs));
    }

    card.appendChild(blocoHorario);

    const linkPagina = criar("a", "botao botao--contorno botao--pequeno", "Página da unidade");
    linkPagina.href = unidade.pagina;
    linkPagina.target = "_blank";
    linkPagina.rel = "noopener noreferrer";
    linkPagina.setAttribute("aria-label", `Página oficial da unidade ${unidade.nome}`);
    acoes.appendChild(linkPagina);
    card.appendChild(acoes);

    return card;
}

function iniciarHome() {
    const grade = document.querySelector("#cursosDestaque");

    if (!grade) {
        return;
    }

    cursos
        .filter((curso) => curso.destaque)
        .forEach((curso) => grade.appendChild(criarCardCurso(curso)));
}

function iniciarPaginaCursos() {
    const lista = document.querySelector("#listaCursos");

    if (!lista) {
        return;
    }

    const catalogo = document.querySelector("#catalogo");
    const detalhe = document.querySelector("#detalheCurso");
    const formBusca = document.querySelector("#formBusca");
    const campoBusca = document.querySelector("#campoBusca");
    const botoesFiltro = document.querySelectorAll("[data-categoria]");
    const contador = document.querySelector("#contadorCursos");
    const semResultados = document.querySelector("#semResultados");
    const botaoVoltar = document.querySelector("#botaoVoltar");
    const tituloOriginal = document.title;

    const estado = { busca: "", categoria: "todos" };

    function renderizar() {
        const resultado = cursos.filter((curso) => {
            const categoriaOk = estado.categoria === "todos" || curso.categoria === estado.categoria;
            const buscaOk = normalizar(curso.nome).includes(normalizar(estado.busca));
            return categoriaOk && buscaOk;
        });

        lista.textContent = "";
        resultado.forEach((curso) => lista.appendChild(criarCardCurso(curso)));

        contador.textContent = resultado.length === 1
            ? "1 curso encontrado"
            : `${resultado.length} cursos encontrados`;

        semResultados.hidden = resultado.length > 0;
    }

    function marcarFiltro(categoria) {
        botoesFiltro.forEach((botao) => {
            botao.setAttribute("aria-pressed", botao.dataset.categoria === categoria);
        });
    }

    function mostrarDetalhe(id) {
        const curso = cursos.find((item) => item.id === id);

        if (!curso) {
            return false;
        }

        document.querySelector("#detalheCategoria").textContent = categorias[curso.categoria];
        document.querySelector("#detalheTitulo").textContent = curso.nome;

 const imagemDetalhe = document.querySelector("#detalheImagem");
        imagemDetalhe.src = `${raiz}assets/images/${imagensCategorias[curso.categoria]}`;
        imagemDetalhe.alt = `Imagem ilustrativa do curso ${curso.nome}`;
       
        document.querySelector("#detalheResumo").textContent = curso.resumo;
        document.querySelector("#detalheModalidade").textContent = curso.modalidade;
        document.querySelector("#detalheInscricao").href = `contato.html?curso=${curso.id}`;

        catalogo.hidden = true;
        detalhe.hidden = false;
        document.title = `${curso.nome} | Senac-RS`;
        document.querySelector("#detalheTitulo").focus();
        window.scrollTo(0, 0);

        return true;
    }

    function mostrarCatalogo() {
        detalhe.hidden = true;
        catalogo.hidden = false;
        document.title = tituloOriginal;
    }
    campoBusca.addEventListener("input", () => {
        estado.busca = campoBusca.value;
        renderizar();
    });
    formBusca.addEventListener("submit", (evento) => {
        evento.preventDefault();
        estado.busca = campoBusca.value;
        renderizar();
    });
    botoesFiltro.forEach((botao) => {
        botao.addEventListener("click", () => {
            estado.categoria = botao.dataset.categoria;
            marcarFiltro(estado.categoria);
            renderizar();
        });
    });
    lista.addEventListener("click", (evento) => {
        const link = evento.target.closest("[data-curso]");

        if (link) {
            evento.preventDefault();
            mostrarDetalhe(link.dataset.curso);
            atualizarUrl(`?curso=${link.dataset.curso}`);
        }
    });

    botaoVoltar.addEventListener("click", () => {
        mostrarCatalogo();
        atualizarUrl(window.location.pathname);
    });

    window.addEventListener("popstate", () => {
        const id = new URLSearchParams(window.location.search).get("curso");

        if (id && mostrarDetalhe(id)) {
            return;
        }

        mostrarCatalogo();
    });

    const buscaUrl = parametros.get("busca");
    const categoriaUrl = parametros.get("categoria");
    const cursoUrl = parametros.get("curso");

    if (buscaUrl) {
        estado.busca = buscaUrl;
        campoBusca.value = buscaUrl;
    }

    if (categoriaUrl && (categoriaUrl in categorias)) {
        estado.categoria = categoriaUrl;
        marcarFiltro(categoriaUrl);
    }

    renderizar();

    if (cursoUrl) {
        mostrarDetalhe(cursoUrl);
    }
}

function iniciarPaginaUnidades() {
    const lista = document.querySelector("#listaUnidades");

    if (!lista) {
        return;
    }

const formCidade = document.querySelector("#formCidade");
const campoCidade = document.querySelector("#campoCidade");
const contador = document.querySelector("#contadorUnidades");
const semUnidades = document.querySelector("#semUnidades");

    function renderizar() {
        const termo = normalizar(campoCidade.value);

const resultado = unidades.filter((unidade) => {
            return normalizar(unidade.cidade).includes(termo) || normalizar(unidade.nome).includes(termo);
        });

        lista.textContent = "";
        resultado.forEach((unidade) => lista.appendChild(criarCardUnidade(unidade)));

        contador.textContent = resultado.length === 1
            ? "1 unidade encontrada"
            : `${resultado.length} unidades encontradas`;

        semUnidades.hidden = resultado.length > 0;
    }

    campoCidade.addEventListener("input", renderizar);

    formCidade.addEventListener("submit", (evento) => {
        evento.preventDefault();
        renderizar();
    });
   
const cidadeUrl = parametros.get("cidade");

    if (cidadeUrl) {
        campoCidade.value = cidadeUrl;
    }

    renderizar();
}

    function iniciarPaginaContato() {

const formulario = document.querySelector("#formContato");

    if (!formulario) {
        return;
    }

const campos = formulario.querySelectorAll("[data-validar]");
const mensagemSucesso = document.querySelector("#mensagemSucesso");

    function mostrarErro(campo, erro) {
        document.querySelector(`#erro-${campo.id}`).textContent = erro;
        campo.setAttribute("aria-invalid", erro !== "");
        campo.classList.toggle("campo__entrada--invalido", erro !== "");
    }

    function validarCampo(campo) {
        const valor = campo.type === "checkbox" ? campo.checked : campo.value.trim();
        let erro = "";

        switch (campo.id) {
            case "nome":
                if (valor.length < 3) {
                    erro = "Informe seu nome completo (mínimo de 3 caracteres).";
                }
                break;

            case "telefone":
                if (valor !== "") {
                    const digitos = somenteDigitos(valor).length;

                    if (digitos < 10 || digitos > 11) {
                        erro = "Informe o DDD e o número (10 ou 11 dígitos).";
                    }
                }
                break;

            case "assunto":
                if (valor === "") {
                    erro = "Escolha um assunto.";
                }
                break;

            case "mensagem":
                if (valor.length < 10) {
                    erro = "Escreva pelo menos 10 caracteres.";
                }
                break;

            case "consentimento":
                if (!valor) {
                    erro = "Para enviar, é preciso concordar com o uso dos dados.";
                }
                break;
        }

        mostrarErro(campo, erro);
        return erro === "";
    }

campos.forEach((campo) => {
   campo.addEventListener("blur", () => validarCampo(campo));

        const evento = campo.type === "checkbox" || campo.tagName === "SELECT" ? "change" : "input";

        campo.addEventListener(evento, () => {
            if (campo.getAttribute("aria-invalid") === "true") {
                validarCampo(campo);
            }
        });
    });

formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();

        let primeiroInvalido = null;

        campos.forEach((campo) => {
            if (!validarCampo(campo) && !primeiroInvalido) {
                primeiroInvalido = campo;
            }
        });

        if (primeiroInvalido) {
            mensagemSucesso.hidden = true;
            primeiroInvalido.focus();
            return;
        }

const primeiroNome = formulario.querySelector("#nome").value.trim().split(" ")[0];

        formulario.reset();
        campos.forEach((campo) => mostrarErro(campo, ""));

        document.querySelector("#textoSucesso").textContent = `Obrigado, ${primeiroNome}! Sua mensagem foi registrada. (Simulação: este projeto não envia dados.)`;
        mensagemSucesso.hidden = false;
        mensagemSucesso.focus();
    });

const curso = cursos.find((item) => item.id === parametros.get("curso"));

    if (curso) {
        formulario.querySelector("#assunto").value = "cursos";
        formulario.querySelector("#mensagem").value = `Tenho interesse no curso ${curso.nome}. Gostaria de receber informações sobre valores e datas.`;
    }
}

iniciarHome();
iniciarPaginaCursos();
iniciarPaginaUnidades();
iniciarPaginaContato();
