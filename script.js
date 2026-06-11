// Array global de strings contendo a lista inicial de cantoras
let cantoras = ["Madonna", "Dua Lipa", "Lady Gaga"];

// --- FUNÇÕES DE CONTROLE DE TELA / LOGIN ---

function executarLogin() {
    const usuarioInput = document.getElementById("usuario").value.trim();
    const senhaInput = document.getElementById("senha").value.trim();
    const mensagemErro = document.getElementById("erro-login");

    // Validação de campos vazios
    if (usuarioInput === "" || senhaInput === "") {
        mensagemErro.textContent = "Erro: Todos os campos de login devem ser preenchidos.";
        return;
    }

    // Validação das credenciais
    if (usuarioInput === "aluno" && senhaInput === "fiap2025") {
        mensagemErro.textContent = "";
        document.getElementById("login-container").classList.add("hidden");
        document.getElementById("app-container").classList.remove("hidden");
        
        // Limpa os campos de login para segurança
        document.getElementById("usuario").value = "";
        document.getElementById("senha").value = "";

        // Renderiza a lista inicial
        atualizarInterface();
    } else {
        mensagemErro.textContent = "Erro: Usuário ou senha incorretos.";
    }
}

function executarLogout() {
    document.getElementById("app-container").classList.add("hidden");
    document.getElementById("login-container").classList.remove("hidden");
}


// --- FUNÇÕES DE MANIPULAÇÃO DA LISTA ---

function atualizarInterface() {
    const listaElement = document.getElementById("lista-cantoras");
    listaElement.innerHTML = ""; // Limpa a lista atual na tela

    // Percorre a array utilizando as funções nomeadas para renderizar
    for (let i = 0; i < cantoras.length; i++) {
        const itemLista = criarElementoLista(cantoras[i], i);
        listaElement.appendChild(itemLista);
    }
}

function criarElementoLista(nomeCantora, indice) {
    const li = document.createElement("li");

    const spanNome = document.createElement("span");
    spanNome.className = "nome-item";
    spanNome.textContent = nomeCantora;

    const divAcoes = document.createElement("div");
    divAcoes.className = "acoes";

    // Botão Editar
    const btnEditar = document.createElement("button");
    btnEditar.textContent = "Editar";
    btnEditar.className = "btn-editar";
    btnEditar.onclick = function() { editarCantora(indice); };

    // Botão Remover
    const btnRemover = document.createElement("button");
    btnRemover.textContent = "Remover";
    btnRemover.className = "btn-remover";
    btnRemover.onclick = function() { removerCantora(indice); };

    divAcoes.appendChild(btnEditar);
    divAcoes.appendChild(btnRemover);
    
    li.appendChild(spanNome);
    li.appendChild(divAcoes);

    return li;
}

function validarNomeCantora(nome) {
    const mensagemErro = document.getElementById("erro-cadastro");
    if (nome === "") {
        mensagemErro.textContent = "Erro: O nome da cantora não pode estar vazio.";
        return false;
    }
    mensagemErro.textContent = "";
    return true;
}

function limparInputCadastro() {
    document.getElementById("nome-cantora").value = "";
}

function adicionarNoInicio() {
    const inputCantora = document.getElementById("nome-cantora");
    const nome = inputCantora.value.trim();

    if (validarNomeCantora(nome)) {
        cantoras.unshift(nome); // Adiciona no início da array
        limparInputCadastro();
        atualizarInterface();
    }
}

function adicionarNoFinal() {
    const inputCantora = document.getElementById("nome-cantora");
    const nome = inputCantora.value.trim();

    if (validarNomeCantora(nome)) {
        cantoras.push(nome); // Adiciona no final da array
        limparInputCadastro();
        atualizarInterface();
    }
}

function editarCantora(indice) {
    const valorOriginal = cantoras[indice];
    const novoNome = prompt("Editar nome da cantora:", valorOriginal);

    // Se o usuário cancelar (null) ou deixar o campo vazio/apenas espaços, mantém o original
    if (novoNome === null || novoNome.trim() === "") {
        return; 
    }

    cantoras[indice] = novoNome.trim();
    atualizarInterface();
}

function removerCantora(indice) {
    // Remoção baseada estritamente no índice passado pelo botão
    cantoras.splice(indice, 1);
    atualizarInterface();
}