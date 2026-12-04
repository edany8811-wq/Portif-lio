/*
variaves:
-let
-const
*/ 

let nome = "Daniela"; // string
let idade = 18; // number (inteiro)
let estaPresente = true; // boolean (true ou false)
let altura = 1.70; // number (float)
let nota; // underfined
let media = null; //valor internacional de vazio

const morada = "vila nova"

nome= "Daniela"
idade= 19
// morada= "street"; // nao pode ser alterada uma const

console.log("Meu nome e: "+ nome, "minha idade" + idade);
console.log("minha morada e: " + morada)
console.log(typeof nome); // tipo de dados da variavel nome

let nomCafe = "Capuccino";
let preco = 250; // escudos
let quantidade;
let resposta = prompt("Quantos Capuccinos deseja pedir?");
quantidade = parseInt(resposta);
let total = 0;

total = preco * quantidade;
console.log(nome + "pediu" + quantidade + " " + nomCafe);
console.log("O total a pagar e de " + total + "escudos.");


// ===========================================================================
// Aula 2 - Operadores e estruturas de controlo 
// A caixa do café Morabeza
// ===========================================================================

const aluno = "Daniela";
console.log(`O nome do aluno e: ${aluno}`); // o nome do aluno e: Daniela

const precoCafe = 80;
const precoCapuccino = 50;

console.log(`a soma dos dois : ${precoCafe + precoCapuccino}`);// a soma dos dois
console.log(`Subtraindo: ${precoCafe - precoCapuccino}`);// subtraindo: 9.5
console.log(`O preco de tres cafe e: ${precoCafe * 3}`);// o preco dos tres cafes 
console.log(`O black friday preco do cafe pela metade: ${precoCafe / 2}`);

console.log(`Resto de divisao : ${precoCafe % 2}`);
console.log(`Exponencial: ${precoCafe ** 2}`);
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       

let caixa = 0;
let poteGorjeta = 0;
 
// vendi um café
caixa += precoCafe; // caixa = caixa + precoCafe
poteGorjeta += precoCafe * 0.1; // poteGorjeta = poteGorjeta + precoCafe * 0.1

// vendi um capuccino
caixa += precoCapuccino; // caixa = caixa + precoCapuccino
poteGorjeta += precoCapuccino * 0.1; // poteGorjeta = poteGorjeta + precoCapuccino * 0.1

// vendi um cafe com desconto de 10%
caixa += precoCafe; // caixa = caixa + precoCafe
caixa -= precoCafe * 0.1; // caixa = caixa - precoCafe * 0.1

poteGorjeta /= 2;

console.log(`O valor atual da caixa e: ${caixa}`)
 // operadores de incremento e decrementov
 let nunCliente = 0;

 // ++ incrementa (adiciona) mais 1 sobre o valor atual
 // -- decrementa (decrementa) mais um do valor atual

 // entrou um cliente novo 
 nunCliente++; // adicona mais 1 numero de clientes // era 0 ficou 1 
 nunCliente++; // adiciona mais um cliente // era 1 ficou 2

 // saiu um clente 
 nunCliente--; // decrementa (subtrai) mais um cliente // era 2 ficou 1

 console.log(`o numero atual do cliente e: ${nunCliente}`)

 // verificar se o preço o café e maior do que o preço do capuccino

 console.log(precoCafe > precoCapuccino); // false
 console.log(precoCapuccino > precoCafe); // true

 //verifica se o valor do caixa atual e maior do que o 100, se for vai ter bonus para funcvionario 

 console.log(caixa > 100); // true

 // calculo de troco na venda
 let valorPago = 200;
 console.log(valorPago > precoCafe); // true

 console.log(`o troco e de: ${valorPago - precoCafe}`);

 // calculo de troco na venda de um capuccino
 let valorPago2 = 50;
 console.log(valorPago2 === precoCapuccino) //true

 console.log(`op troco e de: ${valorPago2 - precoCapuccino}`);


 // operadores logicos

 const age = 18;
 const genero = "m";

 console.log(10 > 5 && 10 > 14); // false uma das condicoes e falso
 console.log(age >= 18 && genero === "m") // true todas as condicoes sao verdadeiras

 const temCartaoFidelidade = true;
 const temCuponDesconto = false;

 console.log(temCartaoFidelidade || temCuponDesconto); // true pois uma das condicoes e verdadeira 
 console.log(!temCartaoFidelidade); // reponde falso pois ele tem o cartoa respondido true

 // Estruturas de controlo 

 // Decisores

 /*
 if -> se
 else -> senao
else if -> senao se
switch -> escolha
*/

/* Se (if) a idade for maior do que 18 anos entao 
// pode entrar no churasco.
senao se (else if) e estiver acompanhodo de um responsavelo entao 
// pode entrar no churasco.
Senao (else)
// nao pode entrar no churasco.
*/

 if (age >= 18) {
    console.log("é maior de idade");
 }else {
     console.log("nao é maior de idade");
 }

 if (age >= 18 && genero === "m") {
    console.log("El e grandi y matuxu");
 }else if (age >= 18 && genero === "f") {   
    console.log("Ela e grandi y fémia");
}else { 
    console.log("identifica com outro genero");
}

const nacionalidade = "cv"
switch (nacionalidade) { 
case "cv":
console.log("kualeh nha mano!")
break;
case "pt":
console.log("como estás")
break;
case "gui":
console.log("eh cuma de corpu")
break;
case "sen":
console.log("na nga def")
break;
default:
console.log("agh kuza modi stou?") }  
                                          
 // ciclos

 // for -> usamos quando sobermos quantas vezes queresmos que um ciclo rode
 
 for (let i = 1; i <= 5; i++) {  
    console.log(`cliente numero ${i}`);
    }

    let precoTemp = 90; 
    for ( let quantidade = 1; quantidade <= 5; quantidade++) {
   console.log(`${quantidade} cafes custam : ${precoTemp * quantidade}`);
    }

// contador que conta de 10 a 0

for (let i = 10; i >= 0; i--)
    console.log(`Tempo restante : ${i}`);

// while -> nao sabemos quando o ciclo rode e termina
const precoMoinnho = 5000;
const poupancaDiaria = 100;
let totalPoupado = 0;
let dia = 1;  

while (totalPoupado <= precoMoinnho) {
    totalPoupado += poupancaDiaria;
    dia++;

if (dia >= 40) {
    break
  }
}

// Funções

// FUNÇÃO: saudar
// Objetivo: apresentar uma mensagem fixa de boas-vindas.
// Parâmetros: não recebe nenhum.
// Como funciona: quando é chamada, executa console.log() e escreve a mensagem na consola.
// Resultado: não devolve valor; apenas apresenta texto.
// Onde se vê: é executada logo abaixo, na chamada saudar().
function saudar() {
 console.log("Olá, bem-vindo ao café Morabeza!");
}
saudar(); // chamar a função e executar o código.

let nomeCliente;

// FUNÇÃO: receberNomeCliente
// Objetivo: receber o nome de um cliente e guardá-lo na variável nomeCliente.
// Parâmetro: nome = valor enviado quando a função é chamada.
// Como funciona: atribui o valor recebido à variável nomeCliente que foi declarada fora
// da função. Assim, outra função também consegue utilizar esse nome.
// Resultado: altera a variável externa; não devolve valor.
// Onde se vê: é chamada com receberNomeCliente("Joana").
function receberNomeCliente(nome) {
    nomeCliente = nome;
}

// FUNÇÃO: saudarNovoCliente
// Objetivo: cumprimentar o cliente usando o nome que ficou guardado.
// Parâmetros: não recebe nenhum.
// Como funciona: template string (crases) permite inserir o valor de nomeCliente com ${...}.
// console.log() apresenta a mensagem na consola.
// Resultado: não devolve valor; apresenta a saudação.
// Onde se vê: é chamada depois de receberNomeCliente("Joana").
function saudarNovoCliente() {
    console.log(`Olá, ${nomeCliente}, bem-vindo ao café Morabeza!`)
}

receberNomeCliente("Joana");
saudarNovoCliente();


// FUNÇÃO: calcularDesconto
// Objetivo: determinar a percentagem de desconto de acordo com a quantidade e o cartão.
// Parâmetros: quantidade = número de produtos comprados; temCartao = true/false.
// Como funciona: começa com desconto 0. Se quantidade for 10 ou mais, define 15%;
// caso contrário, se for 5 ou mais, define 10%. Se temCartao for true, acrescenta mais 5.
// return desconto envia a percentagem calculada para o local onde a função foi chamada.
// Resultado: devolve um número (percentagem de desconto).
// Onde se vê: o resultado é guardado em valorDeDesconto na chamada calcularDesconto(15, false).
function calcularDesconto(quantidade, temCartao) {
    let desconto = 0;
 if (quantidade >= 10) {
    desconto = 15;
 }

 else if (quantidade >= 5) {
    desconto = 10;
 }

 if (temCartao) {
    desconto += 5;
 }
 return desconto;
}

const valorDeDesconto = calcularDesconto(15, false); // variavel valorDeDesconto recebe o valor de retorno da funcao (ex: 15)

console.log(`Desconto calculado: ${valorDeDesconto}`);

// FUNÇÃO: aplicarDesconto
// Objetivo: calcular o preço final depois de retirar uma percentagem de desconto.
// Parâmetros: subtotal = valor antes do desconto; desconto = percentagem a retirar.
// Como funciona: calcula subtotal * desconto / 100 para obter o valor do desconto;
// subtrai esse valor ao subtotal e guarda o resultado em valorFinal.
// return valorFinal devolve o preço já com desconto.
// Resultado: devolve o total final a pagar.
// Onde se vê: o resultado é guardado na variável totalAPagar.
function aplicarDesconto(subtotal, desconto) {
    let valorFinal;
    valorFinal = subtotal - (subtotal * desconto) / 100;

    return valorFinal;
}

let totalAPagar = aplicarDesconto(150, valorDeDesconto);

console.log(`O valor a pagar é de: ${totalAPagar} ECV`);

// EXEMPLO DE ESTRUTURA DE UMA FUNÇÃO
// Objetivo: mostrar a forma geral de declarar uma função com nome e parâmetro.
// parametro é apenas um exemplo de dado que a função poderia receber.
// O corpo está vazio: os comentários indicam onde seriam colocadas as instruções
// e um eventual return. Esta função é um modelo de estudo, não executa uma tarefa real.
// Onde se vê: é apenas declarada; a chamada abaixo envia a palavra "parametro".
function nomeDaFuncao(parametro) {
    // corpo da funcao
    // retorno da funcao
}

// EXEMPLO DE ARROW FUNCTION (função seta)
// Objetivo: mostrar outra sintaxe para criar uma função, usando => em vez da palavra function.
// parametro é o valor que a função poderia receber.
// O corpo está vazio e serve apenas como modelo; não existe cálculo nem return.
// Onde se vê: a função fica guardada na constante nomeDoArrowFunction; neste código
// não é chamada.
const nomeDoArrowFunction = (parametro) => {
    // corpo da funcao
    // retorno da funcao
};

nomeDaFuncao("parametro");



   // Arrays
   
   const produtos = ["cafe", "capuccino", "mocha", "ice tea", "sopa"];

   console.log(produtos);
    console.log(produtos [2]);
   
 const alunos = [
{  
 nome: "Leandro",
 morada: "Vila Nova",
 },

 {
    nome: "Vanessa",
    morada: "Safende",
 },

 {
    nome:"Daniela",
    morada: "Vila Nova",
 },

 {
    nome: "Tiza",
    morada: "barral street",
 }
]
alunos.push({
    nome:"Janine",
    morada: "Bairro"
})

 alunos[3].morada = "txadinha street"

 for (let i = 0; i < alunos.length; i++) {
    console.log(alunos[i]);
 }

// objetos 
const estudante = {
    nome: "Leandro",
    morada: "Vila Nova",
    id: 1313,
    turno: "Manhã"
}

const estado = document.querySelector("#estado");
const selo = document.querySelector("#selo");

const hora = new Date().getHours();
const aberto = hora >= 7 && hora < 20;

if (aberto) {
    estado.textContent = `Estamos abertos: são ${hora} e fechamos as 20 horas`,
    estado.classList.add("aberto");
    selo.src = "./imagens/aberto.svg";
    selo.alt = "selo aberto";
} else {
    estado.textContent = `Estamos Fechados: são ${hora} e abrimos as 7 horas`;
    estado.classList.add("fechado");
    selo.src = "./imagens/fechado.svg";
    selo.alt = "selo fechado";
}

selo.hidden = false;
    
const menu = document.querySelector("#lista-menu");
const itemMenu = document.createElement("li");
itemMenu.textContent = "café expresso";

menu.appendChild(itemMenu);

const itemMenu2 = document.createElement("li")
itemMenu2.textContent = "Capuccino";

menu.appendChild(itemMenu2);

const itemMenu3 = document.createElement("li");
itemMenu3.textContent = "Mocha";

menu.appendChild(itemMenu3);

const button = document.querySelector("#abrir-loja");
// EVENTO click no botão (função callback escrita como arrow function)
// Objetivo: executar uma ação quando o utilizador clicar no botão abrir-loja.
// () significa que a função não recebe parâmetros; => introduz o corpo da arrow function.
// Neste exemplo, a ação é apenas escrever "Loja aberta!" na consola.
// Onde se vê: ao clicar no elemento HTML que tem id="abrir-loja".
button.addEventListener("click", () => {
    console.log("Loja aberta!");
});