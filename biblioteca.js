// ========================================
// BIBLIOTECA DE PDFs — PLATAFORMA MEDICINA
// ========================================

const SUPABASE_URL = "https://nyawxepatkolhktrsrgj.supabase.co";

const SUPABASE_URL = "https://nyawxepatkolhktrsrgj.supabase.co";
const SUPABASE_KEY = "sb_publishable_Qaa8xNqqGFH73DNS6-76Ww_6t17vbT";
const bibliotecaDB = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const bibliotecaDB = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

const bibliotecaMain = document.getElementById("main");
const bibliotecaBotao = document.getElementById("libraryNavBtn");

let usuarioBiblioteca = null;
let nomeBiblioteca = "";

function escaparBiblioteca(texto) {
    return String(texto).replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[caractere]);
}

function emailInternoBiblioteca(nome) {
    return nome.toLowerCase() + "@login.plataformamedicinaenem.com";
}

function ativarBotaoBiblioteca() {
    document.querySelectorAll(".navbtn").forEach(botao => {
        botao.classList.remove("active");
    });

    bibliotecaBotao.classList.add("active");
}

async function abrirBiblioteca() {
    ativarBotaoBiblioteca();

    const { data } = await bibliotecaDB.auth.getSession();

    if (data.session) {
        usuarioBiblioteca = data.session.user;
        await mostrarBibliotecaPessoal();
    } else {
        usuarioBiblioteca = null;
        await mostrarContasBiblioteca();
    }
}

// ========================================
// LISTA DE CONTAS
// ========================================

async function mostrarContasBiblioteca() {

    bibliotecaMain.innerHTML = `
        <div class="topline">
            <span class="eyebrow">ÁREA DE ESTUDO</span>
        </div>

        <h1>Biblioteca de PDFs</h1>

        <p class="subtitle">
            Entre na sua conta para acessar seus materiais de estudo.
        </p>

        <div class="panel biblioteca-panel">

            <h2>Contas disponíveis</h2>

            <p>Escolha sua conta para entrar na biblioteca.</p>

            <div id="listaContasBiblioteca">
                Carregando contas...
            </div>

            <hr class="biblioteca-linha">

            <h2>Criar uma conta</h2>

            <p>Crie sua própria biblioteca particular.</p>

            <form id="formCadastroBiblioteca">

                <label>Nome de usuário</label>
                <input
                    type="text"
                    id="novoNomeBiblioteca"
                    placeholder="Digite seu nome"
                    minlength="3"
                    maxlength="25"
                    required
                >

                <label>Senha</label>
                <input
                    type="password"
                    id="novaSenhaBiblioteca"
                    placeholder="Crie uma senha"
                    minlength="6"
                    required
                >

                <label>Confirmar senha</label>
                <input
                    type="password"
                    id="confirmarSenhaBiblioteca"
                    placeholder="Digite a senha novamente"
                    minlength="6"
                    required
                >

                <button class="primary" type="submit">
                    Criar minha conta
                </button>

                <p id="mensagemCadastroBiblioteca"></p>

            </form>

        </div>
    `;

    const { data, error } = await bibliotecaDB
        .from("perfis_biblioteca")
        .select("nome_usuario")
        .order("nome_usuario");

    const lista = document.getElementById("listaContasBiblioteca");

    if (error) {
        lista.innerHTML = "Não foi possível carregar as contas.";
        return;
    }

    if (!data || data.length === 0) {
        lista.innerHTML = `
            <div class="empty">
                Ainda não existem contas cadastradas.
                Crie a primeira!
            </div>
        `;
        return;
    }

    lista.innerHTML = data.map(conta => `
        <button
            class="biblioteca-conta"
            onclick="entrarNaContaBiblioteca('${escaparBiblioteca(conta.nome_usuario)}')"
        >
            <span>👤 ${escaparBiblioteca(conta.nome_usuario)}</span>
            <span>Entrar →</span>
        </button>
    `).join("");

    document.getElementById("formCadastroBiblioteca")
        .addEventListener("submit", cadastrarContaBiblioteca);
}

// ========================================
// CADASTRO
// ========================================

async function cadastrarContaBiblioteca(event) {
    event.preventDefault();

    const nome = document.getElementById("novoNomeBiblioteca")
        .value.trim();

    const senha = document.getElementById("novaSenhaBiblioteca").value;

    const confirmar = document.getElementById("confirmarSenhaBiblioteca").value;

    const mensagem = document.getElementById("mensagemCadastroBiblioteca");

    if (!/^[a-zA-Z0-9_-]{3,25}$/.test(nome)) {
        mensagem.textContent =
            "Use de 3 a 25 caracteres: letras, números, _ ou -.";
        return;
    }

    if (senha !== confirmar) {
        mensagem.textContent = "As senhas não são iguais.";
        return;
    }

    mensagem.textContent = "Criando sua conta...";

    const email = emailInternoBiblioteca(nome);

    const { data, error } = await bibliotecaDB.auth.signUp({
        email,
        password: senha
    });

    if (error) {
        mensagem.textContent =
            "Não foi possível criar a conta. Verifique se esse nome já existe.";
        return;
    }

    if (!data.session) {
        mensagem.textContent =
            "A conta foi criada, mas o login automático não foi concluído. Verifique a configuração de confirmação de e-mail no Supabase.";
        return;
    }

    const { error: erroPerfil } = await bibliotecaDB
        .from("perfis_biblioteca")
        .insert({
            id: data.user.id,
            nome_usuario: nome
        });

    if (erroPerfil) {
        mensagem.textContent =
            "A conta foi criada, mas houve um erro ao registrar o nome. Entre em contato com o administrador da plataforma.";
        return;
    }

    usuarioBiblioteca = data.user;
    nomeBiblioteca = nome;

    await mostrarBibliotecaPessoal();
}

// ========================================
// LOGIN
// ========================================

async function entrarNaContaBiblioteca(nome) {

    bibliotecaMain.innerHTML = `
        <button class="back" onclick="mostrarContasBiblioteca()">
            ← Voltar
        </button>

        <div class="panel biblioteca-panel">

            <h2>Entrar na biblioteca</h2>

            <p>Conta selecionada: <strong>${escaparBiblioteca(nome)}</strong></p>

            <form id="formLoginBiblioteca">

                <label>Senha</label>

                <input
                    type="password"
                    id="senhaLoginBiblioteca"
                    placeholder="Digite sua senha"
                    required
                >

                <button class="primary" type="submit">
                    Entrar
                </button>

                <p id="mensagemLoginBiblioteca"></p>

            </form>

        </div>
    `;

    document.getElementById("formLoginBiblioteca")
        .addEventListener("submit", async event => {

            event.preventDefault();

            const senha = document.getElementById("senhaLoginBiblioteca").value;

            const mensagem = document.getElementById("mensagemLoginBiblioteca");

            mensagem.textContent = "Verificando senha...";

            const { data, error } = await bibliotecaDB.auth.signInWithPassword({
                email: emailInternoBiblioteca(nome),
                password: senha
            });

            if (error) {
                mensagem.textContent = "Senha incorreta. Tente novamente.";
                return;
            }

            usuarioBiblioteca = data.user;
            nomeBiblioteca = nome;

            await mostrarBibliotecaPessoal();
        });
}

// ========================================
// BIBLIOTECA PESSOAL
// ========================================

async function mostrarBibliotecaPessoal() {

    const { data: perfil } = await bibliotecaDB
        .from("perfis_biblioteca")
        .select("nome_usuario")
        .eq("id", usuarioBiblioteca.id)
        .single();

    nomeBiblioteca = perfil?.nome_usuario || "Usuário";

    bibliotecaMain.innerHTML = `
        <div class="topline">
            <span class="eyebrow">MINHA BIBLIOTECA</span>

            <button class="delete" onclick="sairBiblioteca()">
                Sair da conta
            </button>
        </div>

        <h1>Olá, ${escaparBiblioteca(nomeBiblioteca)}!</h1>

        <p class="subtitle">
            Seus materiais de estudo estão guardados aqui.
        </p>

        <div class="panel biblioteca-panel">

            <h2>Adicionar PDF</h2>

            <p>Escolha um arquivo PDF para guardar na sua biblioteca.</p>

            <input
                type="file"
                id="arquivoBiblioteca"
                accept=".pdf,application/pdf"
            >

            <button class="primary" onclick="enviarPdfBiblioteca()">
                Adicionar PDF
            </button>

            <p id="mensagemPdfBiblioteca"></p>

        </div>

        <div class="sectionhead">
            <h2>Meus arquivos</h2>
        </div>

        <div id="listaPdfsBiblioteca">
            Carregando arquivos...
        </div>
    `;

    await carregarPdfsBiblioteca();
}

// ========================================
// ENVIAR PDF
// ========================================

async function enviarPdfBiblioteca() {

    const campo = document.getElementById("arquivoBiblioteca");
    const arquivo = campo.files[0];

    const mensagem = document.getElementById("mensagemPdfBiblioteca");

    if (!arquivo) {
        mensagem.textContent = "Selecione um PDF primeiro.";
        return;
    }

    if (arquivo.type !== "application/pdf" &&
        !arquivo.name.toLowerCase().endsWith(".pdf")) {
        mensagem.textContent = "Selecione um arquivo PDF válido.";
        return;
    }

    mensagem.textContent = "Enviando arquivo...";

    const nomeSeguro = arquivo.name.replace(/[^a-zA-Z0-9._-]/g, "_");

    const caminho = `${usuarioBiblioteca.id}/${crypto.randomUUID()}-${nomeSeguro}`;

    const { error: erroUpload } = await bibliotecaDB.storage
        .from("pdfs-biblioteca")
        .upload(caminho, arquivo, {
            contentType: "application/pdf"
        });

    if (erroUpload) {
        mensagem.textContent = "Erro ao enviar o PDF.";
        return;
    }

    const { error: erroRegistro } = await bibliotecaDB
        .from("pdfs_biblioteca")
        .insert({
            usuario_id: usuarioBiblioteca.id,
            nome_arquivo: arquivo.name,
            caminho_arquivo: caminho
        });

    if (erroRegistro) {
        await bibliotecaDB.storage
            .from("pdfs-biblioteca")
            .remove([caminho]);

        mensagem.textContent = "Erro ao registrar o PDF.";
        return;
    }

    mensagem.textContent = "PDF adicionado com sucesso!";

    campo.value = "";

    await carregarPdfsBiblioteca();
}

// ========================================
// LISTAR PDFs
// ========================================

async function carregarPdfsBiblioteca() {

    const lista = document.getElementById("listaPdfsBiblioteca");

    const { data, error } = await bibliotecaDB
        .from("pdfs_biblioteca")
        .select("*")
        .eq("usuario_id", usuarioBiblioteca.id)
        .order("criado_em", { ascending: false });

    if (error) {
        lista.innerHTML = "Não foi possível carregar os arquivos.";
        return;
    }

    if (!data || data.length === 0) {
        lista.innerHTML = `
            <div class="empty">
                Você ainda não adicionou nenhum PDF.
            </div>
        `;
        return;
    }

    lista.innerHTML = data.map(pdf => `
        <div class="biblioteca-arquivo">

            <span>📄 ${escaparBiblioteca(pdf.nome_arquivo)}</span>

            <div>
                <button
                    class="primary"
                    onclick="abrirPdfBiblioteca('${pdf.id}')"
                >
                    Abrir
                </button>

                <button
                    class="delete"
                    onclick="excluirPdfBiblioteca('${pdf.id}')"
                >
                    Excluir
                </button>
            </div>

        </div>
    `).join("");
}

// ========================================
// ABRIR PDF
// ========================================

async function abrirPdfBiblioteca(id) {

    const { data: pdf, error } = await bibliotecaDB
        .from("pdfs_biblioteca")
        .select("*")
        .eq("id", id)
        .eq("usuario_id", usuarioBiblioteca.id)
        .single();

    if (error || !pdf) {
        alert("Não foi possível encontrar esse PDF.");
        return;
    }

    const { data, error: erroUrl } = await bibliotecaDB.storage
        .from("pdfs-biblioteca")
        .createSignedUrl(pdf.caminho_arquivo, 60);

    if (erroUrl) {
        alert("Não foi possível abrir o PDF.");
        return;
    }

    window.open(data.signedUrl, "_blank");
}

// ========================================
// EXCLUIR PDF
// ========================================

async function excluirPdfBiblioteca(id) {

    if (!confirm("Deseja realmente excluir este PDF?")) return;

    const { data: pdf, error } = await bibliotecaDB
        .from("pdfs_biblioteca")
        .select("*")
        .eq("id", id)
        .eq("usuario_id", usuarioBiblioteca.id)
        .single();

    if (error || !pdf) {
        alert("Não foi possível encontrar esse PDF.");
        return;
    }

    const { error: erroArquivo } = await bibliotecaDB.storage
        .from("pdfs-biblioteca")
        .remove([pdf.caminho_arquivo]);

    if (erroArquivo) {
        alert("Não foi possível excluir o arquivo.");
        return;
    }

    const { error: erroRegistro } = await bibliotecaDB
        .from("pdfs_biblioteca")
        .delete()
        .eq("id", id)
        .eq("usuario_id", usuarioBiblioteca.id);

    if (erroRegistro) {
        alert("O arquivo foi removido do armazenamento, mas houve um erro ao atualizar a lista.");
        return;
    }

    await carregarPdfsBiblioteca();
}

// ========================================
// SAIR
// ========================================

async function sairBiblioteca() {

    await bibliotecaDB.auth.signOut();

    usuarioBiblioteca = null;
    nomeBiblioteca = "";

    await mostrarContasBiblioteca();
}

// ========================================
// NAVEGAÇÃO
// ========================================

bibliotecaBotao.addEventListener("click", abrirBiblioteca);

bibliotecaDB.auth.onAuthStateChange((evento, sessao) => {
    if (!sessao) {
        usuarioBiblioteca = null;
    }
});
