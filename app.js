const minefield = document.getElementById("minefield");

/* 🟧 25 HTML MAIS FÁCEIS */
const htmlItems = [
    { type: "html", name: "<div>", answer: "Caixa genérica" },
    { type: "html", name: "<p>", answer: "Parágrafo" },
    { type: "html", name: "<a>", answer: "Link" },
    { type: "html", name: "<img>", answer: "Imagem" },
    { type: "html", name: "<h1>", answer: "Título grande" },

    { type: "html", name: "<h2>", answer: "Título médio" },
    { type: "html", name: "<h3>", answer: "Título pequeno" },
    { type: "html", name: "<ul>", answer: "Lista" },
    { type: "html", name: "<li>", answer: "Item da lista" },
    { type: "html", name: "<button>", answer: "Botão" },

    { type: "html", name: "<input>", answer: "Campo de texto" },
    { type: "html", name: "<form>", answer: "Formulário" },
    { type: "html", name: "<span>", answer: "Texto inline simples" },
    { type: "html", name: "<br>", answer: "Quebra de linha" },
    { type: "html", name: "<strong>", answer: "Negrito" },

    { type: "html", name: "<em>", answer: "Itálico" },
    { type: "html", name: "<nav>", answer: "Menu de navegação" },
    { type: "html", name: "<header>", answer: "Cabeçalho" },
    { type: "html", name: "<footer>", answer: "Rodapé" },
    { type: "html", name: "<section>", answer: "Seção" },

    { type: "html", name: "<article>", answer: "Artigo" },
    { type: "html", name: "<hr>", answer: "Linha horizontal" },
    { type: "html", name: "<main>", answer: "Conteúdo principal" },
    { type: "html", name: "<title>", answer: "Título da página" },
    { type: "html", name: "<small>", answer: "Texto pequeno" }
];

/* 🎨 25 CSS MAIS FÁCEIS (CORRIGIDO) */
const cssItems = [
    { type: "css", name: "color", answer: "Cor do texto" },
    { type: "css", name: "background-color", answer: "Cor de fundo" },
    { type: "css", name: "font-size", answer: "Tamanho da fonte" },
    { type: "css", name: "font-family", answer: "Fonte do texto" },
    { type: "css", name: "text-align", answer: "Alinhamento do texto" },

    { type: "css", name: "margin", answer: "Espaço externo" },
    { type: "css", name: "padding", answer: "Espaço interno" },
    { type: "css", name: "border", answer: "Borda" },
    { type: "css", name: "width", answer: "Largura" },
    { type: "css", name: "height", answer: "Altura" },

    { type: "css", name: "display", answer: "Tipo de exibição" },
    { type: "css", name: "position", answer: "Posição do elemento" },
    { type: "css", name: "top", answer: "Topo" },
    { type: "css", name: "left", answer: "Esquerda" },
    { type: "css", name: "right", answer: "Direita" },

    { type: "css", name: "bottom", answer: "Baixo" },
    { type: "css", name: "border-radius", answer: "Cantos arredondados" },
    { type: "css", name: "cursor", answer: "Tipo do mouse" },
    { type: "css", name: "overflow", answer: "Conteúdo extra" },
    { type: "css", name: "font-weight", answer: "Negrito" },

    { type: "css", name: "background", answer: "Fundo geral" },
    { type: "css", name: "visibility", answer: "Mostrar ou esconder" },
    { type: "css", name: "max-width", answer: "Largura máxima" },
    { type: "css", name: "min-height", answer: "Altura mínima" },
    { type: "css", name: "text-transform", answer: "Maiúsculas/minúsculas" }
];

/* 🔀 junta tudo */
const items = [...htmlItems, ...cssItems];

/* 🎲 embaralha */
function shuffle(arr) {
    arr.sort(() => Math.random() - 0.5);
}

shuffle(items);

/* 🧩 cria o jogo */
items.forEach((item, i) => {
    const cell = document.createElement("div");
    cell.classList.add("cell");

    cell.textContent = i + 1;
    cell.dataset.name = item.name;
    cell.dataset.answer = item.answer;
    cell.dataset.type = item.type;

    cell.addEventListener("click", () => {

        if (cell.classList.contains("revealed")) return;

        if (cell.classList.contains("open")) {
            cell.classList.add("revealed");
            cell.textContent = item.answer;
        } else {
            cell.classList.add(
                "open",
                item.type === "html" ? "type-html" : "type-css"
            );
            cell.textContent = item.name;
        }
    });

    minefield.appendChild(cell);
});