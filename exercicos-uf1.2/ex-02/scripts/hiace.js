// ==========================================================================
// Desafio Bónus: Ano Bissexto
// ==========================================================================

let destino = Number(prompt("Escolha o destino:\n1 - Assomada\n2 - Tarrafal\n3 - Pedra Badejo\n4 - Cidade Velha"));

let nomeDestino;
let preco;

// escolher destino e preco

switch (destino) {
 case 1:
    nomeDestino = "Assomada";
    preco = 250;
    break;

    case 2:
        nomeDestino = "Tarrafal";
        preco = 500;
        break;

        case 3:
        nomeDestino = "Pedra Badejo";
        preco = 200;
        break;

        case 4 :
            nomeDestino = "Cidade Velha"
            preco = 100;
            break;

            default:
                console.log("Este destino não existe .");
}
 

// continuar apenas se o destono for valido
if (destino === 1 || destino === 2 || 
    destino === 3 || destino === 4) {   
 
// Pedir informações do passageiro
let idade = Number(prompt("Digite a idade do passageiro:"));
let hora = Number(prompt("Digite a hora da viagem:"));
let bagagem = prompt("Leva bagagem grande? (s/n)");

if (bagagem !== null) {
    bagagem = bagagem.toLowerCase();
}

// validar informações 
if (
    number.isNaN(idade) || idade < 0 ||
    number.isNaN(hora) || hora < 0 || hora > 23 || 
    (bagagem !== "s" && bagagem !== "n")
){   
    console.log("Dados inválidos. Verifique a idade, hora e a bagagem");

// calcular tarifa conforme a idade
let trafira;

if (idade < 5) {
    tarifa = 0;
} else if (idade < 12 || idade >= 65) {
    tarifa = preco / 2;
} else {
    tarifa = preco;
}

// calculcar valor da bagagem
let valorBagagem = 0;

if (bagagem === "s") {
    valorBagagem = 100;
}

// Verificar viagem noturna
let viagemNoturna = hora >= 19 || hora < 6;

 let valorNoturno = 0;

 if (viagemNoturna) {
    valorNoturno = 50;
 }

 // Calcular total
    let total = tarifa + valorBagagem + valorNoturno;

    // Mostrar resumo
    console.log(`Destino: ${nomeDestino}`);
    console.log(`Hora: ${hora}h`);
    console.log(`Tarifa: ${tarifa} escudos`);
    console.log(`Bagagem: ${bagagem}`);
    console.log(`Viagem noturna: ${viagemNoturna}`);
    console.log(`Total: ${total} escudos`);
  }
} 