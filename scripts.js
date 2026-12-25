function moveSlider(distance) {
    const track = document.getElementById('cubeSliderTrack');
    if (track) {
        track.scrollBy({left: distance, behavior: 'smooth'});}}
const dadosTrilhas = {
    'Todos': {
        titulo: 'Trilha de autonomia financeira e empreendedorismo',
        desc: 'Formação essencial para mulheres que desejam estruturar negócios próprios, prestar serviços autônomos ou conquistar cargos de gestão.',
        qtd: '2 Módulos',
        cards: [{
                num: '1 de 2',
                nome: 'Planejamento e orçamento pessoal',
                desc: 'Fundamentos de finanças, precificação de serviços e fluxo de caixa.',
                horas: '10h'}, {
                num: '2 de 2',
                nome: 'Técnicas de vendas e negociação',
                desc: 'Aprenda a fechar contratos, negociar com clientes e fidelizar seu público.',
                horas: '15h'}]},
    'Gestão e Negócios': {
        titulo: 'Trilha de empreendedorismo e gestão Financeira',
        desc: 'Planejamento estratégico, precificação, controle de caixa e formalização de novos negócios para mulheres empreendedoras.',
        qtd: '2 Módulos',
        cards: [{
                num: '1 de 2',
                nome: 'Gestão financeira e precificação',
                desc: 'Como calcular custos, margem de lucro e administrar o caixa do negócio.',
                horas: '12h'}, {
                num: '2 de 2',
                nome: 'Formalização e modelo de negócios',
                desc: 'Passo a passo para estruturar MEI, parcerias e planos de expansão.',
                horas: '10h'}]},
    'Vendas e Atendimento': {
        titulo: 'Trilha de excelência em vendas e atendimento',
        desc: 'Técnicas de comunicação assertiva, negociação, fidelização e pós-venda humanizado no comércio e serviços.',
        qtd: '2 Módulos',
        cards: [{
                num: '1 de 2',
                nome: 'Atendimento humanizado ao cliente',
                desc: 'Comunicação empática, resolução de conflitos e relacionamento.',
                horas: '10h'}, {
                num: '2 de 2',
                nome: 'Técnicas de vendas e fechamento',
                desc: 'Estratégias de persuasão ética, contorno de objeções e metas.',
                horas: '14h'}]},
    'Carreira': {
        titulo: 'Trilha de liderança feminina e comunicação',
        desc: 'Desenvolvimento de postura executiva, inteligência emocional, oratória e liderança para crescer corporativamente.',
        qtd: '2 Módulos',
        cards: [{
                num: '1 de 2',
                nome: 'Liderança e gestão de pessoas',
                desc: 'Construção de equipes colaborativas e posicionamento de liderança.',
                horas: '15h'}, {
                num: '2 de 2',
                nome: 'Comunicação assertiva e pitch',
                desc: 'Como se posicionar com segurança em reuniões e entrevistas.',
                horas: '10h'}]},
    'Saúde e Bem-estar': {
        titulo: 'Trilha de auxiliar de cuidados e acolhimento',
        desc: 'Capacitação em rotinas de cuidados de saúde preventiva, assistência a idosos e atendimento comunitário.',
        qtd: '2 Módulos',
        cards: [{
                num: '1 de 2',
                nome: 'Introdução ao cuidado e acolhimento',
                desc: 'Primeiros auxílios, ergonomia e rotinas de saúde comunitária.',
                horas: '16h'}, {
                num: '2 de 2',
                nome: 'Gestão da saúde preventiva',
                desc: 'Orientações de bem-estar, medicação básica e suporte familiar.',
                horas: '14h'}]},
    'Marketing': {
        titulo: 'Trilha de marketing digital e redes sociais',
        desc: 'Produção de conteúdo estratégico, branding pessoal/comercial e criação de anúncios para atrair clientes.',
        qtd: '2 Módulos',
        cards: [{
                num: '1 de 2',
                nome: 'Marketing de conteúdo para redes',
                desc: 'Criação de posts, vídeos e estratégias de engajamento no Instagram.',
                horas: '12h'}, {
                num: '2 de 2',
                nome: 'Anúncios e tráfego pago',
                desc: 'Divulgação de produtos e serviços usando Meta Ads e Google Ads.',
                horas: '18h'}]},
    'Tecnologia': {
        titulo: 'Trilha de inclusão digital e tecnologia',
        desc: 'Desenvolva competências digitais fundamentais para operar sistemas modernos e ferramentas do mercado.',
        qtd: '2 Módulos',
        cards: [{
                num: '1 de 2',
                nome: 'Ferramentas digitais de trabalho',
                desc: 'Domínio de planilhas, e-mails corporativos e armazenamento em nuvem.',
                horas: '10h'}, {
                num: '2 de 2',
                nome: 'Lógica e introdução ao código',
                desc: 'Conceitos básicos de raciocínio lógico e automação de rotinas.',
                horas: '12h'}]}};

function filtrarCategoria(categoria, elementoBtn) {
    // tira active de todos os botões e ativa só o clicado
    let botoes = document.getElementsByClassName('filter-pill');
    for (let i = 0; i < botoes.length; i++) {
        botoes[i].classList.remove('active');}
    if (elementoBtn) {
        elementoBtn.classList.add('active');}
    // mostra ou esconde os cards do slider
    let cards = document.querySelectorAll('#cubeSliderTrack .cube-card');
    for (let i = 0; i < cards.length; i++) {
        let catCard = cards[i].getAttribute('data-category');
        if (categoria == 'Todos' || catCard == categoria) {
            cards[i].style.display = 'block';
        } else {
            cards[i].style.display = 'none';}}
    // volta o slider pro início
    let track = document.getElementById('cubeSliderTrack');
    if (track) {
        track.scrollLeft = 0;}
    // atualiza dados da trilha de aprendizagem
    if (typeof dadosTrilhas !== 'undefined') {
        let info = dadosTrilhas[categoria];
        if (!info) {
            info = dadosTrilhas['Todos'];}
        if (info) {
            document.getElementById('trilhaTitulo').innerText = info.titulo;
            document.getElementById('trilhaDescricao').innerText = info.desc;
            document.getElementById('trilhaCursosQtd').innerText = info.qtd;
            // monta os cards em HTML usando um loop 'for' simples
            let htmlCards = '';
            for (let i = 0; i < info.cards.length; i++) {
                let c = info.cards[i];
                htmlCards += '<div class="col-md-6">' +
                    '<div class="trilha-card-item p-3">' +
                    '<span class="badge bg-pink text-white mb-2" style="background-color: #ff529a !important;">Curso ' + c.num + '</span>' +
                    '<h5 class="fw-bold fs-6 text-white">' + c.nome + '</h5>' +
                    '<p class="small mb-2 text-light opacity-75">' + c.desc + '</p>' +
                    '<div class="small text-light opacity-75">⏱️ ' + c.horas + ' • Trilha</div>' +
                    '</div>' +
                    '</div>';}
            document.getElementById('trilhaCardsGrid').innerHTML = htmlCards;}}}

function alternarSenha() {
    const inputSenha = document.getElementById('campoSenha');
    const icone = document.getElementById('iconeOlho');
    if (inputSenha && icone) {
        if (inputSenha.type === 'password') {
            inputSenha.type = 'text';
            icone.classList.remove('bi-eye');
            icone.classList.add('bi-eye-slash');
        } else {
            inputSenha.type = 'password';
            icone.classList.remove('bi-eye-slash');
            icone.classList.add('bi-eye');}}}

document.addEventListener('DOMContentLoaded', function () {
    carregarFotoSalva();
    const inputUpload = document.getElementById('uploadFoto');
    const formDados = document.querySelector('#dados-pane form');
    let fotoTemporaria = null;
    if (inputUpload) {
        inputUpload.addEventListener('change', function (event) {
            const file = event.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function (e) {
                    fotoTemporaria = e.target.result;
                    atualizarFotosNaTela(fotoTemporaria);};
                reader.readAsDataURL(file);}});}
    if (formDados) {
        formDados.addEventListener('submit', function (event) {
            if (fotoTemporaria) {
                localStorage.setItem('fotoPerfilEmpregaElas', fotoTemporaria);
            }});}});

function carregarFotoSalva() {
    const fotoSalva = localStorage.getItem('fotoPerfilEmpregaElas');
    if (fotoSalva) {
        atualizarFotosNaTela(fotoSalva);}}

function atualizarFotosNaTela(srcFoto) {
    const fotosPerfil = document.querySelectorAll('img[src*="cliente.jpg"], .foto-perfil-user');
    fotosPerfil.forEach(img => {
        img.src = srcFoto;});}

document.addEventListener('DOMContentLoaded', function () {
    const ctx = document.getElementById('myChart');
    if (ctx && typeof Chart !== 'undefined') {
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
                datasets: [{
                    label: 'Candidaturas',
                    data: [12, 25, 18, 30, 22, 28, 15],
                    lineTension: 0.3,
                    backgroundColor: 'rgba(255, 82, 154, 0.1)',
                    borderColor: '#ff529a',
                    borderWidth: 3,
                    pointBackgroundColor: '#ff529a',
                    pointBorderColor: '#ffffff',
                    pointRadius: 5,
                    fill: true}]},
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false}},
                scales: {
                    x: {
                        ticks: {color: '#ffffff'},
                        grid: {color: 'rgba(255, 255, 255, 0.1)'}},
                    y: {
                        ticks: {color: '#ffffff'},
                        grid: {color: 'rgba(255, 255, 255, 0.1)'}
                    }}}});}});

function alternarSalvar(btn) {
    if (btn.classList.contains('btn-saved')) {
        btn.classList.remove('btn-saved');
        btn.innerHTML = '<i class="bi bi-bookmark"></i> Salvar';
    } else {
        btn.classList.add('btn-saved');
        btn.innerHTML = '<i class="bi bi-bookmark-fill"></i> Salva';
    }}

function enviarCandidatura(id) {
    const input = document.getElementById('cvInput' + id);
    const msg = document.getElementById('msgSucesso' + id);
    if (input && input.files.length > 0) {
        msg.style.display = 'block';
    } else {
        alert('Por favor, selecione seu arquivo de currículo antes de enviar.');
    }}
function atualizarCont() {
    const contador = document.getElementById('contadorCursos');
    if (!contador) return;
    const cards = document.querySelectorAll('#cubeSliderTrack .cube-card');
    let totalVisiveis = 0;
    cards.forEach(card => {
        if (card.style.display !== 'none') {
            totalVisiveis++;
        }
    });
    contador.innerText = totalVisiveis;}
// função para contar as vagas visíveis
function atualizarContadorVagas() {
    const contador = document.getElementById('contadorVagas');
    if (!contador) return;
    const cardsVagas = document.querySelectorAll('#gridVagas .col');
    let totalVisiveis = 0;
    cardsVagas.forEach(card => {
        if (card.style.display !== 'none' && !card.classList.contains('d-none')) {
            totalVisiveis++;}});
    contador.innerText = totalVisiveis;}
document.addEventListener('DOMContentLoaded', atualizarContadorVagas);
document.addEventListener('DOMContentLoaded', atualizarCont);

document.addEventListener("DOMContentLoaded", () => {
    const musica = document.getElementById("musicaFundo");
    const btnSom = document.getElementById("btnSom");
    const imgSom = document.getElementById("imgSom");
    //caminho das suas duas imagens de som
    const imgLigado = "som.png";
    const imgDesligado = "som.png";
    // 1. recupera o tempo exato onde a música estava na página anterior
    const tempoSalvo = localStorage.getItem("musicaTempo");
    if (tempoSalvo) { musica.currentTime = parseFloat(tempoSalvo);}
    // 2. verifica se o usuário mutou o som antes (o padrão inicial é ligado)
    let somLigado = localStorage.getItem("somLigado") !== "desligado";
    // 3. função para atualizar o estado visual e o áudio (usando mute em vez de pause)
    function atualizarSom() {
        if (somLigado) {
            musica.muted = false;
            imgSom.src = imgLigado;
            localStorage.setItem("somLigado", "ligado");
            // tenta dar o play contínuo
            musica.play().catch(() => {
                // se o navegador bloquear o autoplay, ativa no primeiro clique na tela
                const ativarSomNoClique = () => {
                    musica.play();
                    document.removeEventListener('click', ativarSomNoClique);};
                document.addEventListener('click', ativarSomNoClique);
            });} else {
            musica.muted = true; // mantém a música rodando em silêncio no fundo para não resetar o tempo
            imgSom.src = imgDesligado;
            localStorage.setItem("somLigado", "desligado");
            // garante que ela dê play mesmo mutada para o tempo continuar correndo
            musica.play().catch(() => {
            });}}
    // 4. inicializa o som na página
    atualizarSom();
    // 5. evento de clique para ligar/desligar (muta e desmuta instantaneamente sem pausar)
    btnSom.addEventListener("click", (e) => {
        e.stopPropagation(); // impede o clique de ativar outros eventos na página
        somLigado = !somLigado;
        atualizarSom();});
    // 6. salva o tempo atual da música constantemente para a próxima página saber onde continuar
    setInterval(() => {
        if (musica && !musica.paused) {
            localStorage.setItem("musicaTempo", musica.currentTime);
        }}, 200);}); // atualiza a cada 200 milissegundos

document.addEventListener('DOMContentLoaded', function () {
    // verifica se existe um hash na URL (#)
    const hash = window.location.hash;
    if (hash) {
        // procura o botão da aba que aponta para essa pane
        const tabTrigger = document.querySelector(`[data-bs-target="${hash}"]`);
        if (tabTrigger) {
            // cria a instância do tab do Bootstrap e ativa a aba
            const tab = new bootstrap.Tab(tabTrigger);
            tab.show();}}});

document.addEventListener('DOMContentLoaded', function () {
    // lista de imagens disponíveis para cada tópico
    const banco = {
        'img-stem': [
            'imgs/13.PNG',
            'imgs/49.JPG',
            'imgs/51.jpeg'],
        'img-op': [
            'imgs/31.jpg'
           ],
        'img-gestao': [
            'imgs/11.jpg',
            'imgs/52.jpg',
            'imgs/42.jpg'
            ]};
    const estilosPorImagem = {
        'imgs/49.JPG': 'foco-topo',
        'imgs/52.jpg': 'foco-topo',
        'imgs/42.jpg': 'foco-topo'};
    // função que escolhe uma imagem aleatória do banco
    function sort(idElemento, listaImagens) {
        const elementoImg = document.getElementById(idElemento);
        if (elementoImg && listaImagens.length > 0) {
            const indiceAleatorio = Math.floor(Math.random() * listaImagens.length);
            const imagemEscolhida = listaImagens[indiceAleatorio];
            elementoImg.src = imagemEscolhida;
            elementoImg.classList.remove('foco-topo', 'foco-topo', 'foco-topo');
            // se a imagem escolhida tiver uma regra cadastrada, adiciona a classe correspondente
            if (estilosPorImagem[imagemEscolhida]) {
                elementoImg.classList.add(estilosPorImagem[imagemEscolhida]);}}}
    // sorteia uma imagem nova para cada um dos 3 tópicos
    sort('img-stem', banco['img-stem']);
    sort('img-op', banco['img-op']);
    sort('img-gestao', banco['img-gestao']);});

document.addEventListener('DOMContentLoaded', function () {
    const banco = {
        'img-foco': [
            'imgs/46.jpg',
            'imgs/4.jpg'
            ]};
    const estilosPorImagem = {
        'imgs/46.jpg': 'focus',
        'imgs/4.jpg': 'foco'};
    function sort(idElemento, listaImagens) {
        const elementoImg = document.getElementById(idElemento);
        if (elementoImg && listaImagens.length > 0) {
            const indiceAleatorio = Math.floor(Math.random() * listaImagens.length);
            const imagemEscolhida = listaImagens[indiceAleatorio];
            elementoImg.src = imagemEscolhida;
            elementoImg.classList.remove('foco', 'foco');
            if (estilosPorImagem[imagemEscolhida]) {
                elementoImg.classList.add(estilosPorImagem[imagemEscolhida]);}}}
    sort('img-foco', banco['img-foco']);});

window.onload = function () {
    var tabelas = document.querySelectorAll("tbody[data-tabela]");
    if (tabelas.length > 0) {
        var xhr = new XMLHttpRequest();
        xhr.open("GET", "tabela.json", true);
        xhr.onload = function () {
            if (xhr.status === 200) {
                var dados = JSON.parse(xhr.responseText);
                for (var i = 0; i < tabelas.length; i++) {
                    var tbody = tabelas[i];
                    var nomeTabela = tbody.getAttribute("data-tabela");
                    var lista = dados[nomeTabela];
                    var html = "";
                    for (var j = 0; j < lista.length; j++) {
                        html += "<tr>";
                        html += "<td>" + lista[j].col1 + "</td>";
                        html += "<td>" + lista[j].col2 + "</td>";
                        html += "<td>" + lista[j].col3 + "</td>";
                        html += "</tr>";}
                    tbody.innerHTML = html;}}};xhr.send();}};

// filtra as vagas pela barra de pesquisa e pelos 5 menus
function filtrarVagas() {
    var input = document.getElementById("inputBuscaVaga");
    if (!input) return;
    var textoBusca = input.value.toLowerCase();
    var setoresMarcados = document.querySelectorAll(".filtro-setor:checked");
    var modMarcadas = document.querySelectorAll(".filtro-modalidade:checked");
    var expMarcadas = document.querySelectorAll(".filtro-experiencia:checked");
    var radioSalario = document.querySelector('input[name="salario"]:checked');
    var radioData = document.querySelector('input[name="dataPub"]:checked');
    var cards = document.querySelectorAll("#gridVagas .col");
    var totalVisivel = 0;
    for (var i = 0; i < cards.length; i++) {
        var card = cards[i];
        var mostrar = true;
        // pega o número da vaga (1, 2, 3, 4 ou 5) para ler o modal correspondente
        var numVaga = card.getAttribute("data-ordem");
        var modal = document.getElementById("modalVaga" + numVaga);
        var textoCard = card.innerText.toLowerCase();
        var textoModal = modal ? modal.innerText.toLowerCase() : "";
        // barra de pesquisa
        if (textoBusca !== "" && textoCard.indexOf(textoBusca) === -1) {
            mostrar = false;}
        // setor
        if (setoresMarcados.length > 0) {
            var achouSetor = false;
            var setorVaga = card.getAttribute("data-setor");
            for (var s = 0; s < setoresMarcados.length; s++) {
                if (setorVaga === setoresMarcados[s].value) {
                    achouSetor = true;}}
            if (!achouSetor) mostrar = false;}
        // modalidade
        if (modMarcadas.length > 0) {
            var achouMod = false;
            for (var m = 0; m < modMarcadas.length; m++) {
                if (textoModal.indexOf(modMarcadas[m].value.toLowerCase()) !== -1) {
                    achouMod = true;}}
            if (!achouMod) mostrar = false;}
        // experiência
        if (expMarcadas.length > 0) {
            var achouExp = false;
            for (var e = 0; e < expMarcadas.length; e++) {
                if (textoModal.indexOf(expMarcadas[e].value.toLowerCase()) !== -1) {
                    achouExp = true;}}
            if (!achouExp) mostrar = false;}
        // salário
        if (radioSalario) {
            var salarioVaga = parseFloat(card.getAttribute("data-salario"));
            var faixa = radioSalario.value.split("-");
            var min = parseFloat(faixa[0]);
            var max = parseFloat(faixa[1]);
            if (salarioVaga < min || salarioVaga > max) {
                mostrar = false;}}
        // data de publicação
        if (radioData && radioData.value !== "qualquer") {
            var diasVaga = parseInt(card.getAttribute("data-dias"));
            var diasLimite = parseInt(radioData.value);
            if (diasVaga > diasLimite) {
                mostrar = false;}}
        if (mostrar) {
            card.style.display = "block";
            totalVisivel++;
        } else {
            card.style.display = "none";}}
    document.getElementById("contadorVagas").innerText = totalVisivel;}

// botão "limpar" de cada filtro
function limparFiltro(botao) {
    var menu = botao.closest(".dropdown-menu");
    var inputs = menu.querySelectorAll("input");
    for (var i = 0; i < inputs.length; i++) {
        if (inputs[i].id === "dt1") {
            inputs[i].checked = true;
        } else {
            inputs[i].checked = false;}}
    filtrarVagas();}

// ordenação por "mais antigos" ou "mais novos"
function ordenarVagas(tipo) {
    var grid = document.getElementById("gridVagas");
    if (!grid) return;
    var cards = Array.from(grid.children);
    cards.sort(function (a, b) {
        // lê a data escrita no canto inferior direito do card
        var dataA = a.querySelector("small.opacity-50").innerText.trim().split("/");
        var dataB = b.querySelector("small.opacity-50").innerText.trim().split("/");
        // converte data em número continuo invertido para comparar facilmente
        var numA = Number(dataA[2] + dataA[1] + dataA[0]);
        var numB = Number(dataB[2] + dataB[1] + dataB[0]);
        if (tipo === "novos") {
            return numB - numA; // maior data primeiro (mais novos)
        } else {
            return numA - numB; // menor data primeiro (mais antigos)
        }});
    // reinsere os cards na tela na nova ordem
    for (var i = 0; i < cards.length; i++) {
        grid.appendChild(cards[i]);}
    document.getElementById("optMaisNovos").style.color = (tipo === "novos") ? "#ff529a" : "#ffffff";
    document.getElementById("optMaisAntigos").style.color = (tipo === "antigos") ? "#ff529a" : "#ffffff";}
var categoriaCursoAtual = "Todos";
function filtrarCategoria(categoria, botaoClicado){
    categoriaCursoAtual = categoria;
    // atualiza o botão ativo (deixa o clicado rosa e os outros normais)
    var botoes = document.querySelectorAll(".filter-pill");
    for (var i = 0; i < botoes.length; i++) {
        botoes[i].classList.remove("active");}
    if (botaoClicado) {
        botaoClicado.classList.add("active");}
    filtrarCursos();}
// filtra pela barra de pesquisa + categoria selecionada
function filtrarCursos() {
    var input = document.getElementById("inputBuscaCurso");
    if (!input) return;
    var textoBusca = input.value.toLowerCase().trim();
    var cards = document.querySelectorAll("#cubeSliderTrack .cube-card");
    var visiveis = 0;
    for (var i = 0; i < cards.length; i++) {
        var card = cards[i];
        var categoriaCard = card.getAttribute("data-category");
        var textoCard = card.innerText.toLowerCase();
        var bateCategoria = (categoriaCursoAtual === "Todos") || (categoriaCard === categoriaCursoAtual);
        var bateTexto = (textoBusca === "") || (textoCard.indexOf(textoBusca) !== -1);
        if (bateCategoria && bateTexto) {
            card.style.display = "block";
            visiveis++;
        } else {
            card.style.display = "none";}}
    // atualiza o contador de trilhas/cursos
    var contador = document.getElementById("contadorCursos");
    if (contador) {
        contador.innerText = visiveis;}}
// faz as setas < e > do carrossel deslizarem os cards
function moveSlider(distancia) {
    var track = document.getElementById("cubeSliderTrack");
    if (track) {
        track.scrollLeft += distancia;}}
// atualiza o contador assim que a página abre
window.addEventListener("load", function () {
    filtrarCursos();});

// função auxiliar para exibir a caixa de diálogo estilizada
function exibirCaixaDialogo({ titulo, iconeClasse, conteudoHtml, textoBotao = "Fechar", redirecionarUrl = null }) {
    const modalEl = document.getElementById("modalDialogoCadastro");
    const tituloEl = document.getElementById("modalDialogoTitulo");
    const corpoEl = document.getElementById("modalDialogoCorpo");
    const btnOk = document.getElementById("modalDialogoBtnOk");
    tituloEl.innerHTML = `<i class="bi ${iconeClasse} text-pink"></i><span>${titulo}</span>`;
    corpoEl.innerHTML = conteudoHtml;
    btnOk.textContent = textoBotao;
    // remove redirecionamento anterior e configura novo se houver
    btnOk.onclick = function () {
        if (redirecionarUrl) {
            window.location.href = redirecionarUrl; }};
    const modalBootstrap = bootstrap.Modal.getOrCreateInstance(modalEl);
    modalBootstrap.show();}
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("formCadastro");
    if (!form) return;
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const nome = document.getElementById("nome").value.trim();
        const sobrenome = document.getElementById("sobrenome").value.trim();
        const paisDoc = document.getElementById("paisDoc").value;
        const documento = document.getElementById("documento").value.trim();
        const ddi = document.getElementById("codigoDDI").value;
        const celular = document.getElementById("celular").value.trim();
        const dataNasc = document.getElementById("dataNasc").value;
        const cep = document.getElementById("cep").value.trim();
        const endereco = document.getElementById("endereco").value.trim();
        const numero = document.getElementById("numero").value.trim();
        const complemento = document.getElementById("complemento").value.trim();
        const cidade = document.getElementById("cidade").value.trim();
        const estado = document.getElementById("estado").value.trim().toUpperCase();
        const email = document.getElementById("email").value.trim();
        const confirmarEmail = document.getElementById("confirmarEmail").value.trim();
        const senha = document.getElementById("senha").value;
        const confirmarSenha = document.getElementById("confirmarSenha").value;
        const modalidade = document.querySelector('input[name="modalidade"]:checked')?.value || "";
        const ident = document.getElementById("ident").value;
        const raca = document.getElementById("raca").value;
        const nivel = document.getElementById("nivel").value;
        const deficiencia = document.getElementById("deficiencia").value;
        const orientacao = document.getElementById("orientacao").value;
        const curriculoInput = document.getElementById("curriculo");
        const checkTermos = document.getElementById("checkTermos").checked;
        // atalho para exibir erro bonito e focar no campo
        function mostrarErro(mensagem, idCampoFoco) {
            exibirCaixaDialogo({
                iconeClasse: "bi-exclamation-triangle-fill",
                titulo: "Atenção no preenchimento",
                conteudoHtml: `<p class="mb-0 text-light">${mensagem}</p>`,
                textoBotao: "Corrigir"});
            if (idCampoFoco) {
                document.getElementById("modalDialogoCadastro").addEventListener("hidden.bs.modal", function () {
                    document.getElementById(idCampoFoco)?.focus();
                }, { once: true }); }}
        // validações
        if (nome.length < 2 || sobrenome.length < 2) return mostrarErro("Por favor, preencha seu nome e sobrenome completos.", "nome");
        if (documento.replace(/\D/g, "").length !== 11) return mostrarErro("O número do CPF deve conter exatamente 11 dígitos.", "documento");
        const celLimpo = celular.replace(/\D/g, "");
        if (celLimpo.length < 10 || celLimpo.length > 11) return mostrarErro("Informe um número de celular válido com DDD (10 ou 11 dígitos).", "celular");
        if (!dataNasc) return mostrarErro("Informe sua data de nascimento.", "dataNasc");
        if (cep.replace(/\D/g, "").length !== 8) return mostrarErro("O CEP deve conter 8 dígitos.", "cep");
        if (!endereco || !numero || !cidade || estado.length !== 2) return mostrarErro("Preencha corretamente endereço, número, cidade e Estado (UF com 2 letras).", "endereco");
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return mostrarErro("Digite um endereço de e-mail válido.", "email");
        if (email !== confirmarEmail) return mostrarErro("Os e-mails digitados não coincidem.", "confirmarEmail");
        if (senha.length < 6) return mostrarErro("A senha deve ter no mínimo 6 caracteres.", "senha");
        if (senha !== confirmarSenha) return mostrarErro("As senhas digitadas não coincidem.", "confirmarSenha");
        if (!ident || !raca || !nivel || !deficiencia || !orientacao) return mostrarErro("Selecione todas as opções de diversidade e nível educacional.", "ident");
        if (curriculoInput.files.length === 0) return mostrarErro("Por favor, anexe seu currículo em PDF ou DOC.", "curriculo");
        if (!checkTermos) return mostrarErro("Você precisa concordar com os Termos de Uso e Política de Privacidade.", "checkTermos");
        const nomeArquivo = curriculoInput.files[0].name;
        const dataFormatada = dataNasc.split("-").reverse().join("/");
        // monta o cartão visual com os dados preenchidos
        const htmlResumo = `
            <p class="small text-light opacity-75 mb-3">
                Seus dados foram validados com sucesso! Confira o resumo do seu cadastro no <strong class="text-white">EMPREGA</strong><span class="text-pink fw-bold">ELAS</span>:
            </p>
            <div class="resumo-dados-lista">
                <div class="resumo-dados-item"><span class="resumo-dados-label">Nome:</span> ${nome} ${sobrenome}</div>
                <div class="resumo-dados-item"><span class="resumo-dados-label">Documento (${paisDoc}):</span> ${documento}</div>
                <div class="resumo-dados-item"><span class="resumo-dados-label">Celular:</span> ${ddi} ${celular}</div>
                <div class="resumo-dados-item"><span class="resumo-dados-label">Nascimento:</span> ${dataFormatada}</div>
                <div class="resumo-dados-item"><span class="resumo-dados-label">Endereço:</span> ${endereco}, ${numero}${complemento ? " - " + complemento : ""} — ${cidade}/${estado} (${cep})</div>
                <div class="resumo-dados-item"><span class="resumo-dados-label">E-mail:</span> ${email}</div>
                <div class="resumo-dados-item"><span class="resumo-dados-label">Modalidade:</span> ${modalidade}</div>
                <div class="resumo-dados-item"><span class="resumo-dados-label">Diversidade:</span> ${ident} • ${raca} • ${orientacao}</div>
                <div class="resumo-dados-item"><span class="resumo-dados-label">Escolaridade:</span> ${nivel}</div>
                <div class="resumo-dados-item"><span class="resumo-dados-label">Deficiência:</span> ${deficiencia}</div>
                <div class="resumo-dados-item"><span class="resumo-dados-label">Currículo:</span> <i class="bi bi-file-earmark-check text-pink"></i> ${nomeArquivo}</div>
            </div>
        `;
        exibirCaixaDialogo({
            titulo: "Cadastro Concluído!",
            iconeClasse: "bi-stars",
            conteudoHtml: htmlResumo,
            textoBotao: "Concluir", redirecionarUrl: "entrar.html"
    });});});

function alternarSalvar(botao) {
  const icone = botao.querySelector("i");
  const estaSalva = icone.classList.contains("bi-bookmark-fill");
  if (estaSalva) {
    // se a página tiver a classe "pagina-salvas" no body, remove o card inteiro
    if (document.body.classList.contains("pagina-salvas")) {
      const cardColuna = botao.closest(".col");
      if (cardColuna) {
        cardColuna.remove();}
      // atualiza o contador de vagas, se ele existir na página
      const contador = document.getElementById("contadorVagas");
      const grid = document.getElementById("gridVagas");
      if (contador && grid) {
        const vagasVisiveis = grid.querySelectorAll('.col:not([style*="display: none"])').length;
        contador.textContent = vagasVisiveis; }
      return; }
    // caso contrário (página normal de vagas), apenas volta para "Salvar"
    icone.classList.replace("bi-bookmark-fill", "bi-bookmark");
    botao.innerHTML = '<i class="bi bi-bookmark"></i> Salvar';
  } else {
    icone.classList.replace("bi-bookmark", "bi-bookmark-fill");
    botao.innerHTML = '<i class="bi bi-bookmark-fill"></i> Salva';}}

let cardParaExcluir = null;
// guarda o card sempre que clicar em qualquer botão "Excluir vaga"
document.addEventListener("click", function (event) {
  const botaoExcluir = event.target.closest(".btn-delete-vaga");
  if (botaoExcluir) {
    cardParaExcluir = botaoExcluir.closest(".col");
  }
});
// chamada diretamente pelo onclick="confirmarExclusaoVaga()" do modal
function confirmarExclusaoVaga() {
  if (cardParaExcluir) {
    cardParaExcluir.remove();
    cardParaExcluir = null;
    // atualiza o contador de vagas ("X vagas para você")
    const contador = document.getElementById("contadorVagas");
    const grid = document.getElementById("gridVagas");
    if (contador && grid) {
      contador.textContent = grid.querySelectorAll('.col:not([style*="display: none"])').length;}}}

