// ==========================================================================
// O Detetive de Erros: a Mercearia da Tia Lena
// Ficheiro corrigido — por cima de cada linha corrigida há um comentário
// com a mensagem de erro que a Console mostrava (ou, nos erros sem mensagem,
// com o que estava errado).
// ==========================================================================

const nomeLoja = "Mercearia da Tia Lena";

// Erro 1 (mensagem vermelha):
//   SyntaxError: Unexpected identifier 'produto' (detetive.js:2)
// Não pode haver um espaço no nome de uma variável. Juntámos as duas
// palavras em camelCase: "nome produto" -> nomeProduto.
let nomeProduto = "Arroz";

let precoQuilo = 150;

// Erro 2 (mensagem vermelha):
//   SyntaxError: Unexpected number (detetive.js:3)
// Um identificador não pode começar por um algarismo. "2quilos" é
// ilegal; mudámos para doisQuilos. (Esta variável até não é usada, mas
// mesmo assim tinha de ser corrigida porque o SyntaxError impede todo o
// ficheiro de correr.)
let doisQuilos = precoQuilo * 2;

// Erro 3 (mensagem vermelha):
//   ReferenceError: PrecoQuilo is not defined (detetive.js:5)
// O JavaScript é sensível a maiúsculas e minúsculas. A variável chama-se
// precoQuilo (P minúsculo); PrecoQuilo (P maiúsculo) não existe. O mesmo
// acontecia com nomeProduto, que só passou a existir depois de corrigir o
// Erro 1.
console.log(`${nomeLoja}: ${nomeProduto} a ${precoQuilo} escudos o quilo.`);

// Erro 4 (mensagem vermelha):
//   TypeError: Assignment to constant variable. (detetive.js:8)
// stock estava declarado com const, mas a linha seguinte faz
// stock = stock - 5, ou seja, tenta alterar o valor. Variáveis que mudam
// têm de ser declaradas com let.
let stock = 40;
stock = stock - 5;
console.log(`Ficaram ${stock} sacos de arroz.`);

let quantidade = "3";

// Erro 5 (SEM mensagem — só resultado errado):
// O operador estava errado: precoQuilo + quantidade, em que quantidade é a
// string "3". Como o + em JavaScript também concatena texto, 150 + "3" dava
// "1503" (e aparecia "3 quilos custam 1503 escudos", que não faz sentido).
// O cálculo certo é 3 quilos × 150 escudos = 450, por isso o operador é *.
// Com o *, o JavaScript converte a string "3" em número automaticamente
// (é por isso que "10" * 5 dá 50, ao contrário de "10" + 5 que dá "105").
let total = precoQuilo * quantidade;
console.log(`3 quilos custam ${total} escudos.`);

// Erro 6 (SEM mensagem — só resultado errado):
// emPromocao estava a receber a string "false" (entre aspas), por isso
// typeof emPromocao devolvia "string" em vez de "boolean". Para typeof
// devolver "boolean" tem de ser o valor booleano false, sem aspas.
let emPromocao = false;
console.log(typeof emPromocao);                                                                                                                                                                                                   