/*
variaves:
-let
-const
*/ 

let nome= "Daniela"; // string
let idade= 18; // number (inteiro)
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

