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


formulario.addEventListener("submit", (evento) => { evento.preventDefault();

console.log(`Nome: ${campoNome.value}`);
});

function validarNome(nome) {
    if (nome.trim ().length < 3) {
        return "Nome inválido! Insira um nome com pelo menos 3 caracteres.";
    }
}

function validarTelefone(telefone) {
    if (telefone.trim().length !== 7) {
        return `Telefone inválido! O telefone deve ter exatamente 7 dígitos.`;
    }
    return "";
}