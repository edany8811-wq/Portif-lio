

 // A Pauta da Turma


let nome = prompt("Digite o nome do formando");
let nota = Number(prompt("Digite a nota final (0 a 20):"));

// validar a nota
if (Number.isNaN(nota) || nota < 0 || nota > 20) {
    console.log("A nota tem de ser um número de 0 a 20.");
} else {

    let classificacao;

    // classificação
    if (nota < 10) {
        classificacao = "Não aprovado";
    } else if (nota < 14) {
        classificacao = "Suficiente";
    } else if (nota < 16) {
        classificacao = "Bom";
    } else if (nota < 18) {
        classificacao = "Muito bom";
    } else {
        classificacao = "Excelente";
    }

    // aprovação
    let aprovado = nota >= 10;

    // valores que faltam para 20
    let falta = 20 - nota;

    // verificar se a nota é par
    let notaPar = nota % 2 === 0;

    // Mostrar resultados
    console.log(`Nome: ${nome}`);
    console.log(`Nota: ${nota}`);
    console.log(`Classificação: ${classificacao}`);
    console.log(`Aprovado: ${aprovado}`);
    console.log(`Faltam ${falta} valores para chegar aos 20.`);
    console.log(`A nota é um número par? ${notaPar}`);
}
