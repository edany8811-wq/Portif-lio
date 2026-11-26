// ==========================================================================
// Desafio Bónus: Ano Bissexto
// ==========================================================================

let destino = nunber(prompt(
    "Escolha o destino:\n1 - Assomada\n2 - Tarrafal\n3 - Pedra Badejo\n4 - Cidade Velha"
));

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
 
