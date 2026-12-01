const DESCONTO_CARTAO = 5;

const menu = [
    {
        codigo: 1,
        nome: "Café Expresso",
        preco: 50,
        disponivel: true,
    },
    {
        codigo: 2,
        nome: "Chá",
        preco: 80,
        disponivel: true,   
    },
    {
        codigo: 3,
        nome: "Capuccino",
        preco: 120,
        disponivel: false,
    },
    {
        codigo: 4,
        nome: "Latte",
        preco: 150,
        disponivel: true,
    }
    
];

function procurarProduto(menu, codigo) {
    //Função find procura na array um elemento que satisfaça a condição

   return menu.find ((item) => item.codigo === Number(codigo));  
}

function textoMenu() {
    // Função map do array serve para percorrer o array inteiro
    const opcoes = menu.map ((item) => `${item.codigo} ${item.nome} ${item.preco}`);

    // \n tem a mesma funcao que o <br/> do html, quebra de linha 
    //join serve para juntar os elementos da array com um separador
    return `Escolha um produto digitando o código: \n${opcoes.join("\n")} ou digite 0 para termina o pedido`;
} 

function pedirQuantidade(produto) {
    let quantidade = 0;

    do {
        const resposta = prompt(`Insera a quantidade do ${produto.nome}:`)

        if (resposta == 0 || resposta == null) {
            return 0
        }
        quantidade = Number(resposta);

    } while(isNaN(quantidade) || quantidade < 1);

    return quantidade;
}

function acrescemtarAoPedido(pedido, produto, quantidade) {
    const itemPedido = pedido.find((item) => item.codigo === produto.codigo);

    if (!itemPedido) {
        pedido.push({
            codigo: produto.codigo,
            nome: produto.nome,
            preco: produto.preco,
            quantidade: quantidade,
        });
    } else {
        itemPedido.quantidade += quantidade;
        //Atualizar a lista de pedido
        //splice substitui um ou mais elementos de uma array 
        //indexOf procura o indice (posição) do elemento dentro de uma array

        pedido.splice(pedido.indexOf(itemPedido), 1, itemPedido);
    }
}

function calcularTotal(pedido) {
    let total = 0;

    for (let i = 0; i <pedido.length; i++) {
        total += pedido[i].preco * pedido[i].quantidade;
    }

    return total;
}

function mostrarTalao(pedido, desconto) {
    console.log("====Café Morabeza====");

    for (const itemPedido of pedido) {
        console.log(`${itemPedido.nome} \n \t 
        ${itemPedido.quantidade} x ${itemPedido.preco}
        \t\t ${itemPedido.preco * itemPedido.quantidade} `);
    }

    let subTotal = calcularTotal(pedido);

    console.log(`SubTotal: ${subTotal} ECV`);
    
    if (desconto > 0) {
        const totalAPagar = (subTotal -= subTotal * (desconto / 100)) ;
        console.log(`Desconto: ${desconto}%`);
        console.log(`Total a Pagar: ${totalAPagar} ECV`);
    }
}

const pedido =[];

let codigo = prompt(textoMenu());

while (codigo !== "0" && codigo !== null) {
    const produto = procurarProduto (menu, Number(codigo));
     
    if (!produto) {
        console.log(`o produto com o codigo ${codigo} nao existe! Insera um codigo valido.`)
    } else {
        const quantidade = pedirQuantidade(produto);
        if (quantidade > 0) {
            acrescemtarAoPedido(pedido, produto, quantidade);
        }
    }
    codigo =prompt(textoMenu());
}

if (pedido.length === 0){
    console.log("Nenhum pedido resgistrado! Nada a pagar.");
} else {
    let cartao = Number(
        prompt(
            `Deseja aplicar desconto do cartao? \n 1 -Sim \n - Não \n - Insira o codigo:`
        ),
    );

    if (!isNaN(cartao) && cartao === 1){
        mostrarTalao(pedido, DESCONTO_CARTAO);
    } else{
        mostrarTalao(pedido, 0);
    }
}
function criarItenMenu (produto) {
    const itemMenu = document.createElement("li");
    itemMenu.className = "produto";

    const nome = document.createElement("span");
    nome.textContent = `${produto.codigo}  ${produto.nome}`;
    
    const preco = document.createElement("span");
    preco.className = "preco";
    preco.textContent = `${produto.preco} ECV`;

    itemMenu.append(nome, preco);

    if (!produto.disponivel) {
        itemMenu.classList.add("esgotado");

        const etiqueta = document.createElement("span");
        etiqueta.className = "etiqueta";
        etiqueta.textContent = "Esgotado";
        itemMenu.append(etiqueta);
    }

     return itemMenu;  
      
}
     function desenharMenu() {
        const listMenu = document.querySelector("#lista-menu");

        listMenu.innerHTML = "";

        for ( const item of menu) {
            listMenu.appendChild(criarItenMenu(item));
      }
     }
     desenharMenu();

     const listtalao = document.querySelector("#lista-talao");
     const textoTotal = document.querySelector("#total");
     const semPedido = document.querySelector("#sem-pedido");
     const aviso = document.querySelector("#aviso");

     function mostrarAviso(mensagem) {
        aviso.textContent = mensagem,
        aviso.hidden = mensagem === "";
     }

     function desenharTalao() {
        listtalao.innerHTML = "";
        semPedido.hidden = pedido.length > 0;
        
        for (const itemPedido of pedido) {
        const itemTalao = document.createElement("li");
        itemTalao.textContent = `${itemPedido.quantidade} x ${itemPedido.produto.nome}: ${itemPedido.quantidade * itemPedido.preco} ECV`;

        listtalao.appendChild(itemTalao);
        }

        textoTotal.textContent = calcularTotal(pedido);                                
    }
     function pedir(codigo, quantidade) {
        const produto =procurarProduto(menu, codigo);

        if (!produto) {
            mostrarAviso(`O produto com o código ${codigo} não existe!`);
            return;
        }

        if (!produto.disponivel) {
            mostrarAviso(`O produto com código ${codigo} não está disponível!`);
            return;
        }

        mostrarAviso("");
        const listaPedido = pedido.find((item) => item.codigo === codigo);
     }

     if (!linhaPedido) {
        pedido.push({
            codigo: produto.codigo,
            nome: produto.nome,
            preco: produto.preco,
            quantidade: quantidade
        }),
    } else {
        linhaPedido.quantidade += quantidade;
        pedido.splice(pedido.indexOf(linhaPedido), 1, linhaPedido);
     }

     desenharTalao();
    }

    pedir("2" , 2);
    pedir("3" ,1);
    )