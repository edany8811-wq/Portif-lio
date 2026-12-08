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

function validarEmail(emailInserido) {
    const email = emailInserido.trim().toLowercase();
    if (email === "") {
        return "";
    }
    const arroba = email.indexOF("@");

    if (
        arroba < 1 || arroba === email.length - 1 || email.incluedes ("")  
    ) {
        return "Escreva um email válido. e.x.: exemplo@exemplo.com"
    }
    function hojeEmtexto() {
        return nen DataTransfer():toISOString().slice(0,10)
    }

    function validarData(data) {
        if(data === "") {
            return "";
        }
        if(data < hojeEmtexto()) {
            return "A não ser que tenhas uma máquina do tempo, escolha uma data apartir do dia de hoje!"
        }
        return "";
    }

    function validarHora {
    if (hora === "") {
        return "Escolham a hora.";
    }
    return "";
}

function numeroDePessoasValido(numero) {
    if (numero < 1 || numero > MAXIMO_PESSOAS) {
        return `O numero de pessoas deve estar entre 1 e ${MAXIMO_PESSOAS}`;
    }
    return"";
}

function obeservacoesValidas(observacoes) {
    if (observacoes.length > MAXIMO_OBSERVACOES) {    
    return `As observacoes excedem o limite de ${MAXIMO_OBSERVACOES} caracteres.`
}
return "";
} 

function validarAceite() {
    if(!campoAceito.checked) {
        return `Para enviar está reserva deve aceitar os termos.`;
    }
    return "";
}

function erroDoCampo(campo) {
    switch (campo.id) {
        case "nome" :
            return validarNome(campo.value);
            case "telefone":
                return validarTelefone(campo.value);
                case"data":
                return validarData(campo.value);
                case "hora":
                    return validarHora(campo.value)
                    case "pessoas":
                    return numeroDePessoasValido;
                    case "email":
                        return validarEmail(campo.value)
                        case "observacoes":
                        return obeservacoesValidas;
                        case "aceito":
                        return validarAceite;
                        default:
                            return "";

    }
}

function validarCampo(campo) {
    const erro = erroDoCampo(campo);
    const paragrafoErro = document.querySelector(`#erro-${campo.id}`);

    paragrafoErro.textContent = erro;

    if (erro === "") {
        campo.removeAttribute("area-invalid");
        return true;
    }
    campo.setAttribute("area-invalid", "true");
    return false; 
}

const camposValidados = [
    campoNome,
    campoTelefone,
    campoData,
    campoHora,
    campoNumeroPessoas,
    campoEmail,
    campoObservacoes
    campoAceito
];

function validarFormulario() {
    const primeiroErrado = null;
    for (const campo of camposValidados) {
        if (!validarCampo(campo)) {
            primeiroErrado = campo;
            break;
        }
    }
    if (primeiroErrado) {
        primeiroErrado.focus();
        return false;
    }
    return true;
}

formulario.addEventListener("submit", (evento) => {
    event.preventDefault();

    if (!validarFormulario()) {
        return;
    }
    console.log("formulario enviado com sucesso!");
});




