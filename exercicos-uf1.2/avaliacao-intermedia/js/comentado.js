// ==========================================================================
// Avaliação Intermédia: Inscrição no Passeio à Cidade Velha
// Nome do formando: ...
// ==========================================================================
// Já está feita: devolve a data de hoje no formato do campo de data
// ("2026-12-01"). As datas neste formato comparam-se como texto:
// "2026-11-30" < "2026-12-01" dá true.
// COMENTÁRIO: esta função já vinha feita no enunciado.
// new Date() cria a data e hora de agora; toISOString() converte para texto
// ("2026-12-07T02:49:00.000Z"); slice(0, 10) fica só com os 10 primeiros
// caracteres, ou seja, "2026-12-07". Uso-a na validarData.
function hojeEmTexto() {
return new Date().toISOString().slice(0, 10);
}
// A partir daqui, o código é vosso.
// ==========================================================================
// PARTE 1: OS ELEMENTOS DA PÁGINA
// COMENTÁRIO: o document.querySelector("#id") procura na página o elemento com
// esse id e devolve-o. Guardo cada um numa variável com const (porque a
// referência ao elemento não muda), e assim procuro uma vez e uso muitas vezes.
// O texto dentro das aspas tem de ser igual ao id do HTML.
// A variável (campoNome) é o nome que eu escolhi; o id ("#nome") vem do HTML.
// ==========================================================================
// Os CAMPOS (onde a pessoa escreve ou escolhe)
const campoNome = document.querySelector("#nome"); // caixa de texto do nome
const campoEmail = document.querySelector("#email"); // caixa do e-mail
const campoTelefone = document.querySelector("#telefone"); // caixa do telefone
const campoData = document.querySelector("#data"); // campo da data do passeio
const campoAdulto = document.querySelector("#adultos"); // número de adultos (id
no plural)
const campoCrianca = document.querySelector("#criancas"); // número de crianças
(id no plural)
const campoEncontro = document.querySelector("#encontro"); // encontra
// ^ lista de opções (select) do ponto de encontro
const campoTermos = document.querySelector("#termos"); // caixa de marcar das
condições
// Os PARÁGRAFOS DE ERRO (onde aparece a mensagem de erro de cada campo)
// COMENTÁRIO: no HTML, por baixo de cada campo há um <p> vazio com o id

// "erro-" + id do campo. É lá que vou escrever a mensagem.
const erroNome = document.querySelector("#erro-nome");
const erroEmail = document.querySelector("#erro-email");
const erroTelefone = document.querySelector("#erro-telefone");
const erroData = document.querySelector("#erro-data");
const erroAdulto = document.querySelector("#erro-adultos"); // id no plural
const erroCrianca = document.querySelector("#erro-criancas"); // id no plural
const erroEncontro = document.querySelector("#erro-encontro");
const erroTermos = document.querySelector("#erro-termos");
// ATENÇÃO: no index.html não existe nenhum elemento com id "erro-comentarios".
// Esta linha devolve null. Só dá problema se alguém usar o erroComentarios.
const erroComentarios = document.querySelector("#erro-comentarios");
// O formulário inteiro: preciso dele para ouvir o evento "submit" (Inscrever)
const formulario = document.querySelector("#formulario")
// PREÇOS
// COMENTÁRIO: constantes escritas em MAIÚSCULAS por convenção. Ficam num sítio
// só, e se o preço mudar, mudo só aqui.
const PRECO_ADULTO = 2500; // escudos por adulto
const PRECO_CRIANCA = 1500; // escudos por criança
// O elemento onde aparece o total a pagar (um <strong> no HTML)
const campoTotal = document.querySelector("#total");
// COMENTÁRIOS E CONTADOR
const campoComentarios = document.querySelector("#comentarios"); // caixa de
texto grande (textarea)
const campoContador = document.querySelector("#contador"); // texto "0/200
caracteres"
// INSCRIÇÕES
// COMENTÁRIO: o array começa vazio e é const, porque a referência não muda.
// O push e o splice mudam o que está lá dentro, e isso é permitido.
const inscricoes = []; // aqui ficam todas as inscrições
const listaInscricoes = document.querySelector("#lista-inscricoes"); // o <ul>
onde desenho a lista
const semInscricoes = document.querySelector("#sem-inscricoes"); // o texto
"Ainda não há inscrições."
const mensagemSucesso = document.querySelector("#mensagem"); // onde aparece
"Obrigado, ...!"

// ==========================================================================
// PARTE 2: AS FUNÇÕES DE VALIDAÇÃO (uma por regra)
// COMENTÁRIO: todas seguem a mesma ideia. Recebem o valor, e devolvem com
// return a MENSAGEM DE ERRO, ou "" (texto vazio) se o valor está certo.
// Elas só decidem se está certo ou errado, não mexem na página.

// ==========================================================================
// validacoes
// validacoes
// REGRA 1: Nome com pelo menos 3 caracteres, sem contar espaços do início e do
fim.
// trim() tira os espaços das pontas; length conta as letras que sobram.
function validarNome(valor) {
if (valor.trim().length < 3) {
return "Escrevam o nome completo (pelo menos 3 letras).";
}
return "";
}
// REGRA 2: E-mail. Tem de ter @ com algo antes, e um ponto depois do @.
// COMENTÁRIO: o parâmetro chama-se emailInserido.
// ATENÇÃO (linha do const ponto): usa "valor", mas nesta função o parâmetro
// chama-se emailInserido, e "valor" não existe aqui. Dá ReferenceError assim
// que se escreve um e-mail. Também a variável "ponto" não é usada em nenhuma
condição.
// ATENÇÃO (condição do if): "incluedes" está mal escrito (é "includes").
// ATENÇÃO (e-mail vazio): devolve "" (sem erro), mas o enunciado diz que não
pode estar vazio.
function validarEmail(emailInserido) {
// tira os espaços das pontas e passa para minúsculas
const email = emailInserido.trim().toLowerCase();
if (email === "") {
return "";
}
// indexOf("@") dá a posição do @ (começa em 0), ou -1 se não existir
const arroba = email.indexOf("@");
const ponto = valor.indexOf(".", arroba); // procura o ponto DEPOIS do @

// arroba < 1: não há @ ou não há nada antes dele
// arroba === email.length - 1: o @ é o último carácter
// includes(" "): tem espaços
if (arroba < 1 || arroba === email.length - 1 || email.incluedes(" ")) {
return "Escreva um email válido. e.x.: exemplo@exemplo.com";
}
return "";
}
// REGRA 3: Telefone com exatamente 7 algarismos.
// ATENÇÃO: só verifica o tamanho. Falta verificar que são só algarismos
// (por exemplo, "99a4567" passa).

function validarTelefone(telefone) {
if (telefone.trim().length !== 7) {
return `Telefone inválido! O telefone deve ter exatamente 7 dígitos.`;
}
return "";
}
// REGRA 4: Data não pode ser vazia nem no passado.
// As datas (ano-mês-dia) comparam-se como texto: a menor é a mais antiga.
// ATENÇÃO: data vazia devolve "" (sem erro), mas o enunciado diz que não pode
estar vazia.
function validarData(data) {
if (data === "") {
return "";
}
if (data < hojeEmTexto()) {
return "A não ser que tenhas uma máquina do tempo, escolha uma data apartir
do dia de hoje!";
}
return "";
}
// REGRA 5: Adultos, um número inteiro de 1 a 10.
function validarAdulto(valor) {
// O valor de um campo vem sempre como TEXTO, mesmo que escreva 5.
// Number() converte o texto em número (e dá NaN se não for um número).
const numero = Number(valor);
// O if devolve erro se: o campo está vazio, OU não é inteiro (apanha NaN e
// decimais como 2.5), OU é menor que 1, OU é maior que 10.
if (
valor.trim() === "" ||
!Number.isInteger(numero) ||
numero < 1 ||
numero > 10
) {
return "Os adultos tem de ser um número inteiro de 1 a 10.";
}
return "";
}
// REGRA 6 (primeira parte): Crianças, um número inteiro de 0 a 10.
// Igual à dos adultos, mas o mínimo é 0.
function validarCrianca(valor) {
const numero = Number(valor);

if (
valor.trim() === "" ||
!Number.isInteger(numero) ||
numero < 0 ||
numero > 10
) {
return "As criancas tem de ser um número inteiro de 0 a 10.";
}
return "";
}
// REGRA 6 (segunda parte): adultos + crianças não pode passar de 10.
// Precisa dos DOIS valores, por isso recebe dois parâmetros.
function validarTotalAdultoMaisCrianca(valorAdulto, valorCrianca) {
const adulto = Number(valorAdulto); // converte o texto dos adultos em número
const crianca = Number(valorCrianca)
if (adulto + crianca > 10) {
return "Ultrapassou o limite! Adultos mais crianças não pode passar de 10
pessoas.";
}
return "";
}
// validacao de que a escolha do lugar nao ir em branco
// REGRA 7: Ponto de encontro escolhido.
// A primeira opção do select ("Escolham uma opção") tem value="" (vazio).
// Se o valor for vazio, a pessoa não escolheu nada.
function validarPontoEncontro(valor) {
if (valor === "") {
return "Escolha um ponto de encontro.";
}
return "";
}
// REGRA 8: Condições aceites.
// Recebe true (caixa marcada) ou false (não marcada). O "!" quer dizer "não".
function validarTermos(marcado) {
if (!marcado) {
return "A caixa tem de estar marcada.";
}
return "";
}
// REGRA 9: Comentários, opcionais, por isso não têm função de validação.

// ==========================================================================
// PARTE 3: MOSTRAR OU APAGAR O ERRO
// ==========================================================================
// COMENTÁRIO: recebe o campo, o parágrafo do erro desse campo e a mensagem
// (que veio da validação). Faz duas coisas:
// 1. escreve a mensagem no parágrafo (se for "", apaga o texto);
// 2. se há erro, marca o campo com aria-invalid="true" (o CSS pinta-o de
// vermelho e o leitor de ecrã avisa); se não há, tira essa marca.
function mostrarErro(campo, paragrafo, mensagem) {
// textContent escreve texto simples (seguro, nunca executa HTML)
paragrafo.textContent = mensagem;
if (mensagem !== "") {
// setAttribute(nome, valor) põe um atributo no elemento
campo.setAttribute("aria-invalid", "true");
} else {
// removeAttribute(nome) tira o atributo
campo.removeAttribute("aria-invalid");
}
}
// ==========================================================================
// PARTE 4: O EVENTO SUBMIT (quando carrego em "Inscrever")
// COMENTÁRIO: addEventListener("submit", função) diz: quando o formulário for
// enviado, executa esta função. "evento" é um objeto com informação do evento.
// ==========================================================================
formulario.addEventListener("submit", function (evento) {
// Impede o comportamento normal (enviar e recarregar a página).
// Assim valido eu primeiro.
evento.preventDefault();
// Guarda o PRIMEIRO campo com erro, para pôr lá o cursor no fim.
// É "let" porque o valor vai mudar. null quer dizer "ainda nenhum".
let primeiroCampoErrado = null;
// PADRÃO que se repete em cada campo (da linha do const mensagem até ao if):
// 1. valido o valor do campo e guardo a mensagem;
// 2. mostro (ou apago) o erro com mostrarErro;
// 3. se há erro E ainda não guardei nenhum campo errado, guardo este.
const mensagemNome = validarNome(campoNome.value);
mostrarErro(campoNome, erroNome, mensagemNome);
if (mensagemNome !== "" && primeiroCampoErrado === null) {
primeiroCampoErrado = campoNome;
}

const mensagemEmail = validarEmail(campoEmail.value);
mostrarErro(campoEmail, erroEmail, mensagemEmail);
if (mensagemEmail !== "" && primeiroCampoErrado === null) {
primeiroCampoErrado = campoEmail;
}
const mensagemTelefone = validarTelefone(campoTelefone.value);
mostrarErro(campoTelefone, erroTelefone, mensagemTelefone);
if (mensagemTelefone !== "" && primeiroCampoErrado === null) {
primeiroCampoErrado = campoTelefone;
}
const mensagemData = validarData(campoData.value);
mostrarErro(campoData, erroData, mensagemData);
if (mensagemData !== "" && primeiroCampoErrado === null) {
primeiroCampoErrado = campoData;
}
const mensagemAdulto = validarAdulto(campoAdulto.value);
mostrarErro(campoAdulto, erroAdulto, mensagemAdulto);
if (mensagemAdulto !== "" && primeiroCampoErrado === null) {
primeiroCampoErrado = campoAdulto;
}
// CRIANÇAS: valida primeiro o número (0 a 10). Se os adultos e as crianças
// estiverem certos, valida ainda a SOMA (não pode passar de 10) e substitui
// a mensagem. O erro da soma aparece no campo das crianças.
let mensagemCrianca = validarCrianca(campoCrianca.value);
if (mensagemAdulto === "" && mensagemCrianca === "") {
mensagemCrianca = validarTotalAdultoMaisCrianca(
campoAdulto.value,
campoCrianca.value
);
}
mostrarErro(campoCrianca, erroCrianca, mensagemCrianca);
if (mensagemCrianca !== "" && primeiroCampoErrado === null) {
primeiroCampoErrado = campoCrianca;
}
const mensagemEncontro = validarPontoEncontro(campoEncontro.value);
mostrarErro(campoEncontro, erroEncontro, mensagemEncontro);
if (mensagemEncontro !== "" && primeiroCampoErrado === null) {
primeiroCampoErrado = campoEncontro;
}
// Nos termos leio .checked (true/false) em vez de .value

const mensagemTermos = validarTermos(campoTermos.checked);
mostrarErro(campoTermos, erroTermos, mensagemTermos);
if (mensagemTermos !== "" && primeiroCampoErrado === null) {
primeiroCampoErrado = campoTermos;
}
// se há erros, o cursor vai para o primeiro e pára aqui
// focus() põe o cursor no campo; return sai da função e não guarda nada.
if (primeiroCampoErrado !== null) {
primeiroCampoErrado.focus();
return;
}
// tudo certo: guardar e mostrar
// COMENTÁRIO: crio um OBJETO com os dados desta inscrição. Um objeto guarda
// várias informações da mesma coisa (propriedade: valor).
// trim() tira espaços das pontas do nome e do e-mail.
const inscricao = {
nome: campoNome.value.trim(),
email: campoEmail.value.trim(),
telefone: campoTelefone.value,
data: campoData.value,
adultos: Number(campoAdulto.value),
criancas: Number(campoCrianca.value),
ponto: campoEncontro.value,
comentarios: campoComentarios.value,
total: campoTotal.textContent,
};
// push acrescenta o objeto no fim do array
inscricoes.push(inscricao);
// desenha a lista outra vez, já com a nova inscrição
desenharLista();
// template literal (crases): ${...} é substituído pelo valor da variável
mensagemSucesso.textContent = `Obrigado, ${inscricao.nome}! A inscrição foi
registada.`;
// reset() limpa o formulário
formulario.reset();
// o reset limpa os campos mas NÃO atualiza o preço nem o contador,
// por isso volto a chamá-los
atualizarPreco();
atualizarContador();
});
// ==========================================================================
// PARTE 5: O PREÇO

// COMENTÁRIO: calcula o total a pagar e escreve-o no #total.
// ==========================================================================
function atualizarPreco() {
// se os adultos ou as crianças estiverem inválidos, mostra "—"
// (assim nunca aparece NaN). O return sai da função logo.
if (
validarAdulto(campoAdulto.value) !== "" ||
validarCrianca(campoCrianca.value) !== ""
) {
campoTotal.textContent = "—";
return;
}
// chegou aqui, os números estão certos: converte de texto para número
const adultos = Number(campoAdulto.value);
const criancas = Number(campoCrianca.value);
// "let" porque o total pode mudar (desconto)
let total = adultos * PRECO_ADULTO + criancas * PRECO_CRIANCA;
// com 5 ou mais pessoas, há 10% de desconto
// multiplicar por 0.9 é ficar com 90% (tirar 10%)
if (adultos + criancas >= 5) {
total = total * 0.9;
}
// escreve o total na página
campoTotal.textContent = total;
}
// "input" é o evento que acontece sempre que o valor do campo muda.
// Sempre que mudo adultos ou crianças, recalcula o preço.
campoAdulto.addEventListener("input", atualizarPreco);
campoCrianca.addEventListener("input", atualizarPreco);

// ==========================================================================
// PARTE 6: O CONTADOR DE CARACTERES DOS COMENTÁRIOS
// ==========================================================================
function atualizarContador() {
// length dá o número de caracteres do texto
const quantos = campoComentarios.value.length;
// template literal: escreve, por exemplo, "12/200 caracteres"
campoContador.textContent = `${quantos}/200 caracteres`;
}

// corre sempre que escrevo ou apago nos comentários
campoComentarios.addEventListener("input", atualizarContador);

// ==========================================================================
// PARTE 7: VALIDAR ENQUANTO ESCREVO (eventos blur e input)
// COMENTÁRIO: "blur" é o evento que acontece quando SAIO do campo. Valida e
// mostra o erro sem ser preciso enviar. O "input" acontece enquanto escrevo,
// mas só valida outra vez se o campo JÁ tem erro (aria-invalid="true"),
// assim o erro desaparece logo que o valor fica certo.
// O mesmo molde repete-se para cada campo, trocando o campo, o erro e a função.
// ==========================================================================
campoNome.addEventListener("blur", function () {
mostrarErro(campoNome, erroNome, validarNome(campoNome.value));
});
campoNome.addEventListener("input", function () {
// só valida de novo se o campo JÁ está com erro
// getAttribute devolve o valor do atributo, ou null se não existir
if (campoNome.getAttribute("aria-invalid") === "true") {
mostrarErro(campoNome, erroNome, validarNome(campoNome.value));
}
});
campoEmail.addEventListener("blur", function () {
mostrarErro(campoEmail, erroEmail, validarEmail(campoEmail.value));
});
campoEmail.addEventListener("input", function () {
if (campoEmail.getAttribute("aria-invalid") === "true") {
mostrarErro(campoEmail, erroEmail, validarEmail(campoEmail.value));
}
});
campoTelefone.addEventListener("blur", function () {
mostrarErro(campoTelefone, erroTelefone, validarTelefone(campoTelefone.value));
});
campoTelefone.addEventListener("input", function () {
if (campoTelefone.getAttribute("aria-invalid") === "true") {
mostrarErro(campoTelefone, erroTelefone,
validarTelefone(campoTelefone.value));
}
});

campoData.addEventListener("blur", function () {
mostrarErro(campoData, erroData, validarData(campoData.value));
});
campoData.addEventListener("input", function () {
if (campoData.getAttribute("aria-invalid") === "true") {
mostrarErro(campoData, erroData, validarData(campoData.value));
}
});
campoAdulto.addEventListener("blur", function () {
mostrarErro(campoAdulto, erroAdulto, validarAdulto(campoAdulto.value));
});
campoAdulto.addEventListener("input", function () {
if (campoAdulto.getAttribute("aria-invalid") === "true") {
mostrarErro(campoAdulto, erroAdulto, validarAdulto(campoAdulto.value));
}
});

campoCrianca.addEventListener("blur", function () {
mostrarErro(campoCrianca, erroCrianca, validarCrianca(campoCrianca.value));
});
campoCrianca.addEventListener("input", function () {
if (campoCrianca.getAttribute("aria-invalid") === "true") {
mostrarErro(campoCrianca, erroCrianca, validarCrianca(campoCrianca.value));
}
});
// ATENÇÃO (campoEncontro, blur e input): estes eventos chamam validarEncontro,
// que NÃO existe. A função chama-se validarPontoEncontro. Dá ReferenceError
// quando se sai do campo ou se escolhe uma opção.
campoEncontro.addEventListener("blur", function () {
mostrarErro(campoEncontro, erroEncontro, validarEncontro(campoEncontro.value));
});
campoEncontro.addEventListener("input", function () {
if (campoEncontro.getAttribute("aria-invalid") === "true") {
mostrarErro(campoEncontro, erroEncontro,
validarEncontro(campoEncontro.value));
}
});
// ATENÇÃO (campoTermos, blur e input): usam .value, mas numa caixa de marcar

// o que interessa é .checked (true/false). Com .value a caixa dá sempre "on",
// por isso o erro nunca aparece corretamente.
campoTermos.addEventListener("blur", function () {
mostrarErro(campoTermos, erroTermos, validarTermos(campoTermos.value));
});
campoTermos.addEventListener("input", function () {
if (campoTermos.getAttribute("aria-invalid") === "true") {
mostrarErro(campoTermos, erroTermos, validarTermos(campoTermos.value));
}
});

// ==========================================================================
// PARTE 8: DESENHAR A LISTA DE INSCRIÇÕES
// COMENTÁRIO: desenha na página uma linha (li) por cada inscrição do array,
// com um botão Remover. Chama-se sempre que o array muda (ao guardar e ao
remover).
// ==========================================================================
function desenharLista() {
// limpa a lista antes de desenhar tudo outra vez
// (aqui innerHTML = "" é seguro, porque não vem do utilizador)
listaInscricoes.innerHTML = ""; // limpa a lista antes de a desenhar outra
vez
// for com índice: preciso da posição "i" para saber qual remover
for (let i = 0; i < inscricoes.length; i++) {
// a inscrição desta posição
const inscricao = inscricoes[i];
// createElement cria um elemento novo (ainda invisível)
const item = document.createElement("li");
const pessoas = inscricao.adultos + inscricao.criancas;
// textContent (e não innerHTML) por segurança: o nome vem do utilizador
item.textContent = `${inscricao.nome}, ${pessoas} pessoa(s),
${inscricao.data}, ${inscricao.ponto}, ${inscricao.total} escudos `;
// cria o botão Remover
const botao = document.createElement("button");
botao.textContent = "Remover";
// quando clicam no botão...
botao.addEventListener("click", function () {
// splice(posição, quantos) tira elementos do array
inscricoes.splice(i, 1); // tira do array
desenharLista(); // desenha a lista outra vez
});

// appendChild põe um elemento dentro de outro (e só então aparece)
item.appendChild(botao);
listaInscricoes.appendChild(item);
}
// só mostra "Ainda não há inscrições" se a lista estiver vazia
// hidden = true esconde; hidden = false mostra
semInscricoes.hidden = inscricoes.length > 0;
}
// ATENÇÃO: falta chamar desenharLista(); uma vez no fim do ficheiro, para o
// texto "Ainda não há inscrições." aparecer corretamente ao abrir a página.