/* ============================================================
   app.js - FUNCIONAMENTO DO CATÁLOGO
   Normalmente você NÃO precisa mexer aqui.
   Preços, fotos e dados ficam em produtos.js.
   WhatsApp e Instagram ficam em config.js.
   ============================================================ */

/* ---------- Dados vindos dos outros arquivos ---------- */
var PRODUTOS_LISTA = PRODUTOS;
var WHATSAPP = CONFIG.whatsapp;
var INSTAGRAM = CONFIG.instagram;

/* Cor da etiqueta de cada categoria.
   Para criar uma categoria nova, adicione aqui e em NOMES_CATEGORIAS. */
var CORES_CATEGORIAS = {
  BICICLETA: "#1b7fe0",
  SCOOTER: "#5233b5",
  MOTO: "#e8201c",
  CITYCOCO: "#0e8f6b",
  TRICICLO: "#d9800b"
};

/* Nome que aparece no botão de filtro de cada categoria */
var NOMES_CATEGORIAS = {
  BICICLETA: "Bicicletas",
  SCOOTER: "Scooters",
  MOTO: "Motos",
  TRICICLO: "Triciclos"
};

/* Categoria selecionada no momento ("" = todas) */
var categoriaAtual = "";


/* ---------- Funções auxiliares ---------- */

/* Atalho para pegar um elemento da página pelo id */
function pegar(id) {
  return document.getElementById(id);
}

/* Formata número com ponto de milhar: 7500 -> "7.500" */
function formatarNumero(numero) {
  return String(numero).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

/* Link do botão "Pedir orçamento".
   Se o WhatsApp estiver preenchido em config.js, abre o WhatsApp
   com uma mensagem pronta. Se não, abre o Instagram. */
function linkOrcamento(produto) {
  var mensagem = "Olá! Tenho interesse no modelo " + produto.nome + " do catálogo E-Power.";

  if (WHATSAPP) {
    return "https://wa.me/5591920027266" + WHATSAPP + "?text=" + encodeURIComponent(mensagem);
  }
  return INSTAGRAM;
}


/* ---------- Botões de filtro (Todos, Bicicletas, ...) ---------- */
function desenharFiltros() {
  var area = pegar("chips");
  area.innerHTML = "";

  /* O "" representa o botão "Todos" */
  var categorias = [""].concat(Object.keys(NOMES_CATEGORIAS));

  categorias.forEach(function (categoria) {
    var botao = document.createElement("button");
    botao.className = "chip";
    botao.textContent = categoria ? NOMES_CATEGORIAS[categoria] : "Todos";
    botao.setAttribute("aria-pressed", categoria === categoriaAtual);

    botao.onclick = function () {
      categoriaAtual = categoria;
      desenharFiltros();
      desenharProdutos();
    };

    area.appendChild(botao);
  });
}


/* ---------- Monta o HTML de um card de produto ---------- */
function montarCard(produto, posicao) {
  /* "--i" controla o atraso da animação de entrada (máx. 10) */
  var atraso = Math.min(posicao, 10);

  /* Etiqueta de voltagem (só aparece se "volts" estiver preenchido) */
  var etiquetaVolts = produto.volts
    ? '<span class="tag volt">' + produto.volts + 'V</span>'
    : "";

  /* Diferenciais (Bluetooth, Alarme, ...) */
  var diferenciais = produto.diferenciais
    .map(function (texto) {
      return "<em>" + texto + "</em>";
    })
    .join("");

  /* Preço, ou "Consulte o valor" se preco for null */
  var preco = produto.preco != null
    ? "<small>R$</small>" + formatarNumero(produto.preco)
    : "<small>Consulte o valor</small>";

  return (
    '<article class="card" style="--i:' + atraso + '">' +
      '<div class="ph">' +
        '<span class="tag" style="background:' + CORES_CATEGORIAS[produto.categoria] + '">' +
          produto.categoria +
        "</span>" +
        etiquetaVolts +
        '<img src="imagens/' + produto.foto + '" alt="' + produto.nome + '" loading="lazy">' +
      "</div>" +
      '<div class="b">' +
        "<h2>" + produto.nome + "</h2>" +
        '<div class="sp">' +
          "<div><b>" + formatarNumero(produto.potencia) + "</b> <small>W</small><span>POTÊNCIA</span></div>" +
          "<div><b>" + produto.autonomia + "</b> <small>km</small><span>AUTONOMIA</span></div>" +
          "<div><b>" + produto.velocidade + "</b> <small>km/h</small><span>VELOCIDADE</span></div>" +
        "</div>" +
        '<div class="tg">' + diferenciais + "</div>" +
        '<div class="buy">' +
          '<div class="pr">' + preco + "</div>" +
          '<a href="' + linkOrcamento(produto) + '" target="_blank" rel="noopener">Pedir orçamento</a>' +
        "</div>" +
      "</div>" +
    "</article>"
  );
}


/* ---------- Desenha a lista de produtos (aplica busca, filtro e ordem) ---------- */
function desenharProdutos() {
  var busca = pegar("q").value.toLowerCase().trim();
  var ordem = pegar("s").value; /* "0" padrão, "1" menor preço, "2" maior preço */

  /* 1) Filtra por categoria e pelo texto da busca */
  var lista = PRODUTOS_LISTA.filter(function (produto) {
    var categoriaOk = !categoriaAtual || produto.categoria === categoriaAtual;
    var buscaOk = produto.nome.toLowerCase().indexOf(busca) > -1;
    return categoriaOk && buscaOk;
  });

  /* 2) Ordena por preço (sem preço vai para o fim da lista) */
  if (ordem !== "0") {
    lista.sort(function (a, b) {
      var precoA = a.preco == null ? 1e9 : a.preco;
      var precoB = b.preco == null ? 1e9 : b.preco;
      return ordem === "1" ? precoA - precoB : precoB - precoA;
    });
  }

  /* 3) Escreve os cards na página */
  pegar("g").innerHTML = lista.length
    ? lista.map(montarCard).join("")
    : '<p class="none">Nenhum modelo encontrado.</p>';
}


/* ---------- Inicialização ---------- */
pegar("q").oninput = desenharProdutos;   /* digitou na busca */
pegar("s").onchange = desenharProdutos;  /* mudou a ordem */

desenharFiltros();
desenharProdutos();

/* Link do Instagram no rodapé */
var linkInstagram = pegar("ig");
linkInstagram.href = CONFIG.instagram;
linkInstagram.textContent = CONFIG.instagramNome;
