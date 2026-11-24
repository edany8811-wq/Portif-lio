/*
variaves:
-let
-const
*/
 // ---- 1. Os dados da viagem -----------------------------------------------
// const: valores que NÃO mudam durante o programa.
// let:  valores que mudam (passageiros, lugaresLivres, numeroLugar, total).
const origem = "Praia (Santioago)"
const destino = "São Felipe (Fogo)"
const precoBilhete = "3500"
let passageiros = "2";
let lugaresLivres = "120"
const temCamorote = "false"
let numeroLugar;
const observacoes = "";

// ---- 2. Os tipos ---------------------------------------------------------
// Mostrar o typeof de cada variável (para observacoes, mostrar o valor).
console.log(typeof origem);
console.log(typeof destino);
console.log(typeof precoBilhete);
console.log(typeof passageiros);
console.log(typeof lugaresLivres)
console.log(typeof temCamorote)
console.log(typeof numeroLugar)
console.log(observacoes)

// ---- 3. O bilhete --------------------------------------------------------
total = preco * passageiros;
lugaresLivres = lugaresLivres - passageiros;

numeroLugar = 27;

console.log(`viagem: ${origem} - ${destino}`);
console.log(`passageiros: ${passageiros}`);
console.log(`lugar: ${temCamorote}`);
console.log(`camarote: ${temCamarote}`);
console.log(`total: ${total} escudos`);
console.log(`lugares livres no barco: ${lugaresLivres}`);

// ---- 4. Mais um passageiro -----------------------------------------------
// Juntou-se mais um passageiro: recalcular o total e tirar mais um lugar.
passageiros = passageiros + 1;
total = precoBilhete * passageiros;
lugaresLivres = lugaresLivres - 1;

console.log("--- Mais um passageiro ---");
console.log(`Com ${passageiros} passageiros, o total é ${total} escudos.`);
console.log(`Lugares livres no barco: ${lugaresLivres}`);