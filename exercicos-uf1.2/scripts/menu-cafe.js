const DESCONTO_CARTAO = 5;

const menu = [
  {
    codigo: 1,
    nome: "Cafe Expresso",
    preco: 50,
    disponivel: true,
  },
  {
    codigo: 2,
    nome: "Chá",
    preco: 80,
    disponivel: true,
  },
  {
    codigo: 3,
    nome: "Capuccino",
    preco: 120,
    disponivel: false,
  },
  {
    codigo: 4,
    nome: "Latte",
    preco: 150,
    disponivel: true,
  },
];

// FUNÇÃO: procurarProduto
// Objetivo: encontrar no array "menu" o produto cujo código corresponde ao código recebido.
// Parâmetros: menu = lista de produtos; codigo = código digitado/recebido.
// Como funciona: find() percorre os produtos e devolve o primeiro que satisfaz a condição.
// Number(codigo) converte o código para número antes da comparação estrita (===).
// Resultado: devolve o objeto do produto encontrado; se não existir, devolve undefined.
// Onde se vê: é usada quando o utilizador escolhe um produto e também na função pedir().
function procurarProduto(menu, codigo) {
  // funcao find procura na array o primeiro elemento que satisfaça a condição

  return menu.find((item) => item.codigo === Number(codigo));
}

// FUNÇÃO: textoMenu
// Objetivo: construir o texto que aparece na janela prompt() com as opções do café.
// Como funciona: map() transforma cada objeto do menu numa linha com código, nome e preço.
// join("\\n") junta essas linhas, separando cada produto por uma quebra de linha.
// Resultado: devolve uma string pronta para ser apresentada no prompt.
// Onde se vê: no prompt inicial e sempre que o programa volta a pedir um código.
function textoMenu() {
  // funcao map do array serve para percorrer o array inteiro
  const opcoes = menu.map(
    (item) => `${item.codigo} ${item.nome} ${item.preco}`,
  );

  // \n tem a mesma funcao que o <br /> do html, quebra de linha
  // join serve para juntar os elementos da array com um separador
  return `Escolha um produto digitando o código: \n${opcoes.join("\n")} 
  ou digite 0 para termina o pedido `;
}

// FUNÇÃO: pedirQuantidade
// Objetivo: perguntar quantas unidades do produto o cliente deseja.
// Parâmetro: produto = objeto com os dados do produto escolhido (por exemplo, nome).
// Como funciona: do...while executa a pergunta pelo menos uma vez e repete se a resposta
// não for um número válido ou for inferior a 1. Number() converte a resposta em número.
// Se a pessoa escrever 0 ou cancelar (null), a função termina devolvendo 0.
// Resultado: devolve a quantidade válida ou 0 quando o pedido é cancelado.
// Onde se vê: é chamada depois de o cliente escolher um produto no menu por código.
function pedirQuantidade(produto) {
  let quantidade = 0;

  do {
    const resposta = prompt(`Insira a quantidade do ${produto.nome}:`);

    if (resposta == 0 || resposta === null) {
      return 0;
    }

    quantidade = Number(resposta);
  } while (isNaN(quantidade) || quantidade < 1);

  return quantidade;
}

// FUNÇÃO: acrescentarAoPedido
// Objetivo: adicionar um produto ao pedido ou aumentar a quantidade se já estiver lá.
// Parâmetros: pedido = array do pedido atual; produto = produto escolhido; quantidade = unidades.
// Como funciona: find() verifica se já existe no pedido um item com o mesmo código.
// Se não existir, push() acrescenta um novo objeto com código, nome, preço e quantidade.
// Se já existir, soma a nova quantidade à quantidade guardada nesse objeto.
// splice(indexOf(...), 1, ...) substitui a posição do item pelo objeto atualizado.
// Resultado: altera o array "pedido" diretamente; não precisa de return.
// Onde se vê: é chamada no fluxo inicial de pedidos, depois de validar a quantidade.
function acrescentarAoPedido(pedido, produto, quantidade) {
  const itemPedido = pedido.find((item) => item.codigo === produto.codigo);

  if (!itemPedido) {
    pedido.push({
      codigo: produto.codigo,
      nome: produto.nome,
      preco: produto.preco,
      quantidade: quantidade,
    });
  } else {
    itemPedido.quantidade += quantidade;
    // Atualizar a lista de pedidos
    // splice substitui um ou mais elementos de uma array
    // indexOf procura o indice (posição) do elemento dentro de uma array

    pedido.splice(pedido.indexOf(itemPedido), 1, itemPedido);
  }
}

// FUNÇÃO: calcularTotal
// Objetivo: calcular quanto custam todos os produtos que estão no pedido.
// Parâmetro: pedido = array com os produtos, preços e quantidades.
// Como funciona: começa total em 0; o for percorre cada posição do array.
// Em cada volta, preço * quantidade calcula o custo daquela linha e é somado ao total.
// Resultado: devolve o valor total em ECV através de return.
// Onde se vê: é usada para apresentar o total do talão e o subtotal no recibo.
function calcularTotal(pedido) {
  let total = 0;

  for (let i = 0; i < pedido.length; i++) {
    total += pedido[i].preco * pedido[i].quantidade;
  }

  return total;
}

// FUNÇÃO: mostrarTalao
// Objetivo: apresentar na consola o recibo do pedido, com subtotal e eventual desconto.
// Parâmetros: pedido = lista de itens; desconto = percentagem de desconto a aplicar.
// Como funciona: escreve o título, percorre os itens com for...of e mostra nome,
// quantidade, preço unitário e custo da linha. Depois chama calcularTotal() para obter
// o subtotal. Se desconto for maior que 0, calcula e apresenta o total após o desconto.
// Resultado: apresenta informação com console.log(); não devolve um valor.
// Onde se vê: no fim do processo de encomenda, quando o cliente escolhe se tem cartão.
function mostrarTalao(pedido, desconto) {
  console.log("===== Café Morabeza =====");

  for (const itemPedido of pedido) {
    console.log(`${itemPedido.nome} \n \t 
            ${itemPedido.quantidade} x ${itemPedido.preco} 
            \t\t ${itemPedido.preco * itemPedido.quantidade} ECV`);
  }

  let subtotal = calcularTotal(pedido);

  console.log(`Subtotal: ${subtotal} ECV`);

  if (desconto > 0) {
    const totalAPagar = (subtotal -= subtotal * (desconto / 100));
    console.log(`Desconto: ${desconto}%`);
    console.log(`Total a Pagar: ${totalAPagar} ECV`);
  }
}

const listaTalao = document.querySelector("#lista-talao");
const textoTotal = document.querySelector("#total");
const semPedido = document.querySelector("#sem-pedido");
const aviso = document.querySelector("#aviso");
const botaoLimpar = document.querySelector("#limpar");
const pesquisa = document.querySelector("#pesquisa");
const CAMPOS_DE_ESCREVER = ["INPUT", "TEXTAREA", "SELECT"];     

pesquisa.addEventListener("input", desenharMenu);

const pedido = [];

let codigo = prompt(textoMenu());

while (codigo !== "0" && codigo !== null) {
  const produto = procurarProduto(menu, Number(codigo));

  if (!produto) {
    console.log(`o produto com o codigo ${codigo} nao existe! 
            Insira um codigo valido.`);
  } else {
    const quantidade = pedirQuantidade(produto);
    if (quantidade > 0) {
      acrescentarAoPedido(pedido, produto, quantidade);
    }
  }
  codigo = prompt(textoMenu());
}

if (pedido.length === 0) {
  console.log("Nenhum pedido registrado! Nada a pagar.");
} else {
  let cartao = Number(
    prompt(
      `Deseja aplicar desconto do cartao? \n 1 - Sim \n 2 - Nao 
      \n Insira o codigo:`,
    ),
  );

  if (!isNaN(cartao) && cartao === 1) {
    mostrarTalao(pedido, DESCONTO_CARTAO);
  } else {
    mostrarTalao(pedido, 0);
  }
}

// FUNÇÃO: criarItemMenu
// Objetivo: criar os elementos HTML que representam um produto na lista visual do menu.
// Parâmetro: produto = objeto com código, nome, preço e disponibilidade.
// Como funciona: createElement() cria elementos; textContent define os textos e
// className/classList aplicam classes CSS. Se estiver esgotado, acrescenta a etiqueta
// "Esgotado". Cria também o botão Pedir e liga-lhe um evento click que chama pedir().
// Os eventos mouseenter e mouseleave destacam o produto e atualizam/restauram a ajuda.
// Resultado: devolve o elemento <li> completo para ser colocado na página.
// Onde se vê: é chamada pela função desenharMenu() para cada produto a apresentar.
function criarItemMenu(produto) {
  const ajuda = document.querySelector("#ajuda");
  const itemMenu = document.createElement("li");
  const TEXTO_AJUDA = ajuda.textContent.trim();
  itemMenu.className = "produto";

  const nome = document.createElement("span");
  nome.textContent = `${produto.codigo} ${produto.nome}`;

  const preco = document.createElement("span");
  preco.className = "preco";
  preco.textContent = `${produto.preco} ECV`;

  itemMenu.append(nome, preco);

  if (!produto.disponivel) {
    itemMenu.classList.add("esgotado");

    const etiqueta = document.createElement("span");
    etiqueta.className = "etiqueta";
    etiqueta.textContent = "Esgotado";
    itemMenu.append(etiqueta);
  }

  const botaoPedir = document.createElement("button");
  botaoPedir.type = "button";
  botaoPedir.textContent = "Pedir";
  botaoPedir.className = "botao";
  botaoPedir.disabled = !produto.disponivel;
  botaoPedir.addEventListener("click", () => {
    pedir(produto.codigo, 1);
  });

  itemMenu.addEventListener("mouseenter", () => {
    itemMenu.classList.add("destaque");
    if (produto.disponivel) {
      ajuda.textContent = `pressione a tecla ${produto.nome} para pedir o produto ${produto.nome}`;
    } else {
      ajuda.textContent = `o produto ${produto.nome} está esgotado`;
    }
  });

  itemMenu.addEventListener("mouseleave", () => {
    itemMenu.classList.remove("destaque");
    ajuda.textContent = TEXTO_AJUDA;
  })
  itemMenu.append(botaoPedir);
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            
  return itemMenu;
}

// FUNÇÃO: desenharMenu
// Objetivo: apresentar na página os produtos do menu, respeitando o texto pesquisado.
// Como funciona: localiza a lista HTML e limpa o seu conteúdo anterior.
// Lê o campo de pesquisa, remove espaços exteriores e converte o texto para minúsculas.
// filter() cria uma lista apenas com produtos cujo nome contém o texto pesquisado.
// Se não houver resultados, chama mostrarAviso() e termina com return.
// Caso existam resultados, percorre-os e acrescenta ao HTML cada item criado por criarItemMenu().
// Resultado: atualiza visualmente a lista do menu; não devolve valor.
// Onde se vê: é chamada ao carregar a página e sempre que o campo pesquisa recebe input.
function desenharMenu() {
  const listMenu = document.querySelector("#lista-menu");

  listMenu.innerHTML = "";

  const textoPesquisa = pesquisa.value.trim().toLowerCase();
  const menuFiltrado = menu.filter((item) =>
    item.nome.toLowerCase().includes(textoPesquisa),
  );

  if (menuFiltrado.length === 0) {
    mostrarAviso("Nenhum produto encontrado!");
    return;
  }

  for (const item of menuFiltrado) {
    listMenu.appendChild(criarItemMenu(item));
  }
}

desenharMenu();


botaoLimpar.addEventListener("click", limparTalao);

// FUNÇÃO: mostrarAviso
// Objetivo: mostrar ou esconder uma mensagem de aviso na página.
// Parâmetro: mensagem = texto que se pretende apresentar; string vazia significa sem aviso.
// Como funciona: textContent coloca o texto no elemento de aviso.
// A propriedade hidden fica true quando a mensagem é vazia e false quando há texto.
// Resultado: altera a apresentação do aviso no HTML; não devolve valor.
// Onde se vê: é chamada em situações como produto inexistente, esgotado ou pesquisa sem resultados.
function mostrarAviso(mensagem) {
  aviso.textContent = mensagem;
  aviso.hidden = mensagem === "";
}

// FUNÇÃO: desenharTalao
// Objetivo: atualizar na página a lista do pedido e o total a pagar.
// Como funciona: limpa a lista antiga, mostra/esconde a indicação de pedido vazio e
// ativa/desativa o botão Limpar conforme existam itens. O for...of percorre cada item,
// cria um <li> com quantidade, nome e subtotal da linha, e cria os botões + e -.
// criarBotaoTalao() prepara esses botões. No fim, calcularTotal() atualiza o total visível.
// Resultado: redesenha o talão na página; não devolve valor.
// Onde se vê: é chamada sempre que o pedido é alterado ou limpo.
function desenharTalao() {
  listaTalao.innerHTML = "";
  semPedido.hidden = pedido.length > 0;
  botaoLimpar.disabled = pedido.length === 0;

  for (const itemPedido of pedido) {
    const itemTalao = document.createElement("li");
    itemTalao.textContent = `${itemPedido.quantidade} x 
    ${itemPedido.nome}:  ${itemPedido.quantidade * itemPedido.preco} ECV`;

    const menos = criarBotaoTalao(
      "-",
      "menos",
      itemPedido.codigo,
      "Diminuir quantidade do produto no pedido",
    );

    const mais = criarBotaoTalao(
      "+",
      "mais",
      itemPedido.codigo,
      "Aumentar quantidade do produto no pedido",
    );
    itemTalao.append(menos, mais);
    listaTalao.append(itemTalao);
  }

  textoTotal.textContent = calcularTotal(pedido);
}
// EVENTO click no talão (função callback)
// Objetivo: perceber se o utilizador clicou no botão + ou – de um produto.
// event representa o acontecimento do clique; target é o elemento que recebeu o clique.
// dataset lê os atributos data-acao e data-codigo criados por criarBotaoTalao().
// Conforme a ação, chama pedir() para somar uma unidade ou tirarUm() para retirar uma.
// Onde se vê: acontece quando o utilizador clica nos controlos de cada linha do talão.
listaTalao.addEventListener("click", (event) => {
  const acao = event.target.dataset.acao;
  const codigo = event.target.dataset.codigo;

  if (acao === "mais") {
    pedir(Number(codigo), 1);
  } else if (acao === "menos") {
    tirarUm(Number(codigo));
  }
});

// FUNÇÃO: pedir
// Objetivo: validar um produto e adicioná-lo ao pedido, ou aumentar a quantidade existente.
// Parâmetros: codigo = código do produto; quantidade = unidades a acrescentar.
// Como funciona: procura o produto com procurarProduto(). Se não existir ou estiver
// indisponível, mostra um aviso e termina com return. Caso esteja disponível, limpa o aviso
// e procura se o produto já existe no pedido. Se for novo, push() guarda os seus dados;
// se já existir, soma a quantidade. Por fim chama desenharTalao() para atualizar a página.
// Resultado: modifica o array pedido e atualiza o talão.
// Onde se vê: nos botões Pedir, nos botões + e nas teclas de atalho 1 a 4.
function pedir(codigo, quantidade) {
  const produto = procurarProduto(menu, codigo);

  if (!produto) {
    mostrarAviso(`o produto com o codigo ${codigo} nao existe!`);
    return;
  }

  if (!produto.disponivel) {
    mostrarAviso(`o produto com o codigo ${codigo} nao esta 
        disponivel!`);
    return;
  }

  mostrarAviso("");
  const linhaPedido = pedido.find((item) => item.codigo === codigo);

  if (!linhaPedido) {
    pedido.push({
      codigo: produto.codigo,
      nome: produto.nome,
      preco: produto.preco,
      quantidade: quantidade,
    });
  } else {
    linhaPedido.quantidade += quantidade;
    pedido.splice(pedido.indexOf(linhaPedido), 1, linhaPedido);
  }

  desenharTalao();
}

// FUNÇÃO: limparTalao
// Objetivo: remover todos os produtos do pedido e deixar o talão vazio.
// Como funciona: splice(0, pedido.length) remove todos os elementos do array,
// começando no índice 0. Depois limpa o aviso e chama desenharTalao() para atualizar a página.
// Resultado: esvazia o pedido; não devolve valor.
// Onde se vê: no botão Limpar e quando o utilizador carrega na tecla Escape.
function limparTalao() {
  pedido.splice(0, pedido.length);
  mostrarAviso("");
  desenharTalao();
}

// EVENTO click em qualquer ponto do documento (função callback)
// Objetivo: registar na consola informações sobre o clique.
// event.target identifica o elemento clicado; event.type indica o tipo de evento;
// clientX e clientY indicam as coordenadas do ponteiro dentro da área visível do navegador.
// Onde se vê: os dados aparecem na consola do navegador (Ferramentas de Programador).
document.addEventListener("click", (event) => {
  console.log(event.target, event.type, event.clientX, event.clientY);
});

// EVENTO keydown no documento (função callback)
// Objetivo: permitir fazer pedidos através do teclado sem clicar nos botões.
// Primeiro verifica se o foco está num campo de escrita; se estiver, return evita
// interferir com o que a pessoa está a escrever. switch(event.key) escolhe a ação:
// teclas 1 a 4 pedem o produto com esse código; Escape limpa o talão; default mostra ajuda.
// Onde se vê: ao pressionar teclas quando a página está ativa e o foco não está num campo.
document.addEventListener("keydown", (event) => {
  if (CAMPOS_DE_ESCREVER.includes(event.target.tagName)) {
    return;
  }
  switch (event.key) {
    case "1" || 1:
      pedir(1, 1);
      break;
    case "2" || 2:
      pedir(2, 1);
      break;
    case "3" || 3:
      pedir(3, 1);
      break;
    case "4" || 4:
      pedir(4, 1);
      break;
    case "Escape":
      limparTalao();
      break;
    default:
      mostrarAviso("Utilize as teclas 1 a 4 para fazer pedidos!");
      break;
  }
});

// FUNÇÃO: criarBotaoTalao
// Objetivo: construir um botão pequeno para aumentar ou diminuir um item no talão.
// Parâmetros: simbolo = texto do botão (+ ou -); acao = ação identificadora;
// codigo = código do produto; descricao = texto acessível para leitores de ecrã.
// Como funciona: cria um <button>, define tipo, texto e classes CSS, coloca a descrição
// em aria-label e guarda ação/código em data-acao e data-codigo (dataset).
// Resultado: devolve o botão criado para ser acrescentado ao item do talão.
// Onde se vê: é chamada dentro de desenharTalao() para cada produto do pedido.
function criarBotaoTalao(simbolo, acao, codigo, descricao) {
  const botao = document.createElement("button");
  botao.type = "button";
  botao.textContent = simbolo;
  botao.className = "botao botao-pequeno";
  botao.setAttribute("aria-label", descricao);
  botao.dataset.acao = acao;
  botao.dataset.codigo = codigo;

  return botao;
}

// FUNÇÃO: tirarUm
// Objetivo: diminuir em uma unidade a quantidade de um produto que está no pedido.
// Parâmetro: codigo = código do produto a alterar.
// Como funciona: find() procura o item no array pedido. Se não existir, return termina.
// Se a quantidade já for 1, também termina para não deixar quantidade zero nesta função.
// Caso contrário, subtrai 1, limpa o aviso e chama desenharTalao() para atualizar a página.
// Resultado: altera a quantidade do item; não devolve valor.
// Onde se vê: quando se clica no botão – (menos) de uma linha do talão.
function tirarUm(codigo) {
  const itemPedido = pedido.find((pedido) => pedido.codigo === codigo);

  if (!itemPedido) {
    return;
  }

  if (itemPedido.quantidade === 1) {
    return;
  }

  itemPedido.quantidade -= 1;
  mostrarAviso("");
  desenharTalao();
}

pedir("2", 2);
pedir("1", 3);
pedir("4", 3);
