// --------------------------------------------------------------------------
// 1. Constantes e elementos do formulário
// --------------------------------------------------------------------------

const MAXIMO_PESSOAS = 8;
const PESSOAS_COM_SINAL = 5; // a partir de 5 pessoas, o café pede um sinal
const SINAL_POR_PESSOA = 200;
const MAXIMO_OBSERVACOES = 150;

const formulario = document.querySelector("#reserva");
const campoNome = document.querySelector("#nome");
const campoTelefone = document.querySelector("#telefone");
const campoData = document.querySelector("#data");
const campoHora = document.querySelector("#hora");
const campoPessoas = document.querySelector("#pessoas");
const campoEmail = document.querySelector("#email");
const campoObservacoes = document.querySelector("#observacoes");
const campoAceito = document.querySelector("#aceito");

const textoSinal = document.querySelector("#sinal");
const contador = document.querySelector("#contador");
const mensagem = document.querySelector("#mensagem");
const listaReservas = document.querySelector("#lista-reservas");
const semReservas = document.querySelector("#sem-reservas");


// EVENTO submit do formulário (função callback)
// Objetivo: executar código quando o formulário de reserva é enviado.
// preventDefault() impede o comportamento normal do formulário (recarregar/navegar a página).
// campoNome.value lê o texto introduzido no campo Nome e console.log() mostra-o na consola.
// Onde se vê: ao carregar no botão de envio do formulário. Neste ficheiro, este evento
// apenas impede o envio normal e mostra o nome; não apresenta ainda uma reserva completa.
formulario.addEventListener("submit", (evento) => { evento.preventDefault();

console.log(`Nome: ${campoNome.value}`);
});

// FUNÇÃO: validarNome
// Objetivo: verificar se o nome introduzido tem pelo menos 3 caracteres úteis.
// Parâmetro: nome = texto recebido do campo de nome.
// Como funciona: trim() remove espaços no início e no fim; length conta os caracteres.
// Se o comprimento for inferior a 3, devolve uma mensagem de erro.
// Resultado: devolve a mensagem quando é inválido. Se for válido, atualmente devolve
// undefined, porque não existe return explícito para o caso válido.
// Onde se vê: deve ser chamada quando o formulário é validado; no código atual ainda
// não aparece nenhuma chamada a esta função.
function validarNome(nome) {
    if (nome.trim ().length < 3) {
        return "Nome inválido! Insira um nome com pelo menos 3 caracteres.";
    }
}

// FUNÇÃO: validarTelefone
// Objetivo: verificar se o telefone tem exatamente 7 caracteres/dígitos.
// Parâmetro: telefone = valor introduzido no campo Telefone.
// Como funciona: trim() retira espaços exteriores e length conta os caracteres.
// Se não tiver 7, devolve uma mensagem de erro; se tiver, devolve string vazia ("").
// Resultado: string com erro ou string vazia quando passa esta verificação.
// Nota: esta verificação conta caracteres, mas não confirma se todos são algarismos.
// Onde se vê: deve ser chamada durante a validação do formulário; ainda não é chamada aqui.
function validarTelefone(telefone) {
    if (telefone.trim().length !== 7) {
        return `Telefone inválido! O telefone deve ter exatamente 7 dígitos.`;
    }
    return "";
}

// FUNÇÃO: validarEmail
// Objetivo pretendido: começar a validar o endereço de email introduzido.
// Parâmetro: emailInserido = texto recebido do campo Email.
// Como funciona no código que foi fornecido: trim() remove espaços exteriores e a intenção
// é converter o texto para minúsculas; se estiver vazio, devolve string vazia.
// Depois tenta localizar o carácter @ com indexOf().
// ATENÇÃO: esta função está incompleta e contém erros de escrita no código original:
// toLowercase() deveria ser toLowerCase() e indexOF() deveria ser indexOf().
// Também não existe ainda uma validação final nem um return para os restantes casos.
// Não corrigi nada, para respeitar o pedido de não alterar o trabalho.
function validarEmail(emailInserido) {
    const email = emailInserido.trim().toLowercase();
    if (email === "") {
        return "";
    }
    const arroba = email.indexOF("@");
}