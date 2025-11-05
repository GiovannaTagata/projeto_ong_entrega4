/* ===================================
   ACESSIBILIDADE - ALTERNÂNCIA DE TEMA
   =================================== */

// Alternar entre tema claro, escuro e alto contraste
let themeIndex = 0;
const themes = ['', 'dark-theme', 'high-contrast'];
const themeIcons = ['🌙', '☀️', '🔆'];
const themeNames = ['Modo Claro', 'Modo Escuro', 'Alto Contraste'];

document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('.theme-icon');

    // Carregar tema salvo
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        themeIndex = themes.indexOf(savedTheme);
        if (themes[themeIndex]) {
            document.body.classList.add(themes[themeIndex]);
        }
        themeIcon.textContent = themeIcons[themeIndex];
        themeToggle.setAttribute('aria-label', `Tema atual: ${themeNames[themeIndex]}. Clique para alternar`);
    }

    // Alternar tema ao clicar
    themeToggle.addEventListener('click', function() {
        // Remover tema atual
        if (themes[themeIndex]) {
            document.body.classList.remove(themes[themeIndex]);
        }

        // Avançar para o próximo tema
        themeIndex = (themeIndex + 1) % themes.length;

        // Aplicar novo tema
        if (themes[themeIndex]) {
            document.body.classList.add(themes[themeIndex]);
        }

        // Atualizar ícone e acessibilidade
        themeIcon.textContent = themeIcons[themeIndex];
        themeToggle.setAttribute('aria-label', `Tema atual: ${themeNames[themeIndex]}. Clique para alternar`);

        // Salvar preferência
        localStorage.setItem('theme', themes[themeIndex]);

        // Anunciar mudança para leitores de tela
        announceToScreenReader(`Tema alterado para ${themeNames[themeIndex]}`);
    });

    // Suporte para teclado (Enter e Espaço)
    themeToggle.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.click();
        }
    });
});

// Função para anunciar mudanças para leitores de tela
function announceToScreenReader(message) {
    const announcement = document.createElement('div');
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-live', 'polite');
    announcement.className = 'sr-only';
    announcement.textContent = message;
    document.body.appendChild(announcement);
    setTimeout(() => announcement.remove(), 1000);
}

/* ===================================
   NAVEGAÇÃO POR TECLADO APRIMORADA
   =================================== */

// Adicionar navegação por teclado no menu
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach((link, index) => {
        link.addEventListener('keydown', function(e) {
            let newIndex;

            switch(e.key) {
                case 'ArrowRight':
                case 'ArrowDown':
                    e.preventDefault();
                    newIndex = (index + 1) % navLinks.length;
                    navLinks[newIndex].focus();
                    break;
                case 'ArrowLeft':
                case 'ArrowUp':
                    e.preventDefault();
                    newIndex = (index - 1 + navLinks.length) % navLinks.length;
                    navLinks[newIndex].focus();
                    break;
                case 'Home':
                    e.preventDefault();
                    navLinks[0].focus();
                    break;
                case 'End':
                    e.preventDefault();
                    navLinks[navLinks.length - 1].focus();
                    break;
            }
        });
    });
});

/* ===================================
   SISTEMA SPA (SINGLE PAGE APPLICATION)
   =================================== */

// Navegação entre páginas
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            // Remove active de todos os links
            navLinks.forEach(l => l.classList.remove('active'));

            // Adiciona active no link clicado
            this.classList.add('active');

            // Esconde todas as páginas
            pages.forEach(page => page.classList.remove('active'));

            // Mostra a página selecionada
            const pageId = this.getAttribute('data-page');
            document.getElementById(pageId).classList.add('active');

            // Se for a página de lista, atualizar a lista
            if (pageId === 'lista') {
                carregarCadastros();
            }
        });
    });
});

/* ===================================
   VALIDAÇÃO DE FORMULÁRIO
   =================================== */

const form = document.getElementById('formCadastro');
const successMessage = document.getElementById('successMessage');

// Função para validar nome completo
function validarNome(nome) {
    const erro = document.getElementById('erroNome');
    const input = document.getElementById('nome');

    if (nome.trim().length < 3) {
        erro.textContent = 'Nome deve ter pelo menos 3 caracteres';
        erro.classList.add('show');
        input.classList.add('error');
        input.classList.remove('success');
        return false;
    }

    if (nome.trim().split(' ').length < 2) {
        erro.textContent = 'Digite o nome completo';
        erro.classList.add('show');
        input.classList.add('error');
        input.classList.remove('success');
        return false;
    }

    erro.classList.remove('show');
    input.classList.remove('error');
    input.classList.add('success');
    return true;
}

// Função para validar email
function validarEmail(email) {
    const erro = document.getElementById('erroEmail');
    const input = document.getElementById('email');
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regex.test(email)) {
        erro.textContent = 'E-mail inválido';
        erro.classList.add('show');
        input.classList.add('error');
        input.classList.remove('success');
        return false;
    }

    erro.classList.remove('show');
    input.classList.remove('error');
    input.classList.add('success');
    return true;
}

// Função para validar CPF
function validarCPF(cpf) {
    const erro = document.getElementById('erroCpf');
    const input = document.getElementById('cpf');
    const numeros = cpf.replace(/\D/g, '');

    if (numeros.length !== 11) {
        erro.textContent = 'CPF deve ter 11 dígitos';
        erro.classList.add('show');
        input.classList.add('error');
        input.classList.remove('success');
        return false;
    }

    // Validação básica de CPF (verifica se não são todos números iguais)
    if (/^(\d)\1+$/.test(numeros)) {
        erro.textContent = 'CPF inválido';
        erro.classList.add('show');
        input.classList.add('error');
        input.classList.remove('success');
        return false;
    }

    erro.classList.remove('show');
    input.classList.remove('error');
    input.classList.add('success');
    return true;
}

// Função para validar telefone
function validarTelefone(telefone) {
    const erro = document.getElementById('erroTelefone');
    const input = document.getElementById('telefone');
    const numeros = telefone.replace(/\D/g, '');

    if (numeros.length < 10 || numeros.length > 11) {
        erro.textContent = 'Telefone inválido (use formato: (00) 00000-0000)';
        erro.classList.add('show');
        input.classList.add('error');
        input.classList.remove('success');
        return false;
    }

    erro.classList.remove('show');
    input.classList.remove('error');
    input.classList.add('success');
    return true;
}

// Função para validar CEP
function validarCEP(cep) {
    const erro = document.getElementById('erroCep');
    const input = document.getElementById('cep');
    const numeros = cep.replace(/\D/g, '');

    if (numeros.length !== 8) {
        erro.textContent = 'CEP deve ter 8 dígitos';
        erro.classList.add('show');
        input.classList.add('error');
        input.classList.remove('success');
        return false;
    }

    erro.classList.remove('show');
    input.classList.remove('error');
    input.classList.add('success');
    return true;
}

// Função para validar endereço
function validarEndereco(endereco) {
    const erro = document.getElementById('erroEndereco');
    const input = document.getElementById('endereco');

    if (endereco.trim().length < 5) {
        erro.textContent = 'Endereço deve ter pelo menos 5 caracteres';
        erro.classList.add('show');
        input.classList.add('error');
        input.classList.remove('success');
        return false;
    }

    erro.classList.remove('show');
    input.classList.remove('error');
    input.classList.add('success');
    return true;
}

// Função para validar cidade
function validarCidade(cidade) {
    const erro = document.getElementById('erroCidade');
    const input = document.getElementById('cidade');

    if (cidade.trim().length < 3) {
        erro.textContent = 'Cidade deve ter pelo menos 3 caracteres';
        erro.classList.add('show');
        input.classList.add('error');
        input.classList.remove('success');
        return false;
    }

    erro.classList.remove('show');
    input.classList.remove('error');
    input.classList.add('success');
    return true;
}

// Função para validar estado
function validarEstado(estado) {
    const erro = document.getElementById('erroEstado');
    const input = document.getElementById('estado');

    if (!estado) {
        erro.textContent = 'Selecione um estado';
        erro.classList.add('show');
        input.classList.add('error');
        input.classList.remove('success');
        return false;
    }

    erro.classList.remove('show');
    input.classList.remove('error');
    input.classList.add('success');
    return true;
}

// Função para validar termos
function validarTermos() {
    const erro = document.getElementById('erroTermos');
    const checkbox = document.getElementById('termos');

    if (!checkbox.checked) {
        erro.textContent = 'Você deve aceitar os termos e condições';
        erro.classList.add('show');
        return false;
    }

    erro.classList.remove('show');
    return true;
}

// Função para validar LGPD
function validarLGPD() {
    const erro = document.getElementById('erroLgpd');
    const checkbox = document.getElementById('lgpd');

    if (!checkbox.checked) {
        erro.textContent = 'Você deve autorizar o uso dos seus dados';
        erro.classList.add('show');
        return false;
    }

    erro.classList.remove('show');
    return true;
}

// Função para validar data de nascimento
function validarDataNascimento(data) {
    const erro = document.getElementById('erroDataNascimento');
    const input = document.getElementById('dataNascimento');

    if (!data) {
        erro.textContent = 'Data de nascimento é obrigatória';
        erro.classList.add('show');
        input.classList.add('error');
        input.classList.remove('success');
        return false;
    }

    const hoje = new Date();
    const nascimento = new Date(data);
    let idade = hoje.getFullYear() - nascimento.getFullYear();
    const mes = hoje.getMonth() - nascimento.getMonth();

    if (mes < 0 || (mes === 0 && hoje.getDate() < nascimento.getDate())) {
        idade--;
    }

    if (idade < 16) {
        erro.textContent = 'Você precisa ter pelo menos 16 anos';
        erro.classList.add('show');
        input.classList.add('error');
        input.classList.remove('success');
        return false;
    }

    if (idade > 120) {
        erro.textContent = 'Data inválida';
        erro.classList.add('show');
        input.classList.add('error');
        input.classList.remove('success');
        return false;
    }

    erro.classList.remove('show');
    input.classList.remove('error');
    input.classList.add('success');
    return true;
}

// Função para validar interesses
function validarInteresses() {
    const erro = document.getElementById('erroInteresse');
    const checkboxes = document.querySelectorAll('input[name="interesse"]');
    const algumSelecionado = Array.from(checkboxes).some(cb => cb.checked);

    if (!algumSelecionado) {
        erro.textContent = 'Selecione pelo menos uma opção';
        erro.classList.add('show');
        return false;
    }

    erro.classList.remove('show');
    return true;
}

// Validação em tempo real
document.getElementById('nome').addEventListener('blur', function() {
    validarNome(this.value);
});

document.getElementById('email').addEventListener('blur', function() {
    validarEmail(this.value);
});

document.getElementById('cpf').addEventListener('blur', function() {
    validarCPF(this.value);
});

document.getElementById('telefone').addEventListener('blur', function() {
    validarTelefone(this.value);
});

document.getElementById('dataNascimento').addEventListener('blur', function() {
    validarDataNascimento(this.value);
});

document.getElementById('cep').addEventListener('blur', function() {
    validarCEP(this.value);
});

document.getElementById('endereco').addEventListener('blur', function() {
    validarEndereco(this.value);
});

document.getElementById('cidade').addEventListener('blur', function() {
    validarCidade(this.value);
});

document.getElementById('estado').addEventListener('blur', function() {
    validarEstado(this.value);
});

// Máscara de CPF
document.getElementById('cpf').addEventListener('input', function(e) {
    let valor = e.target.value.replace(/\D/g, '');

    if (valor.length > 0) {
        valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
        valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
        valor = valor.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    }

    e.target.value = valor;
});

// Máscara de telefone
document.getElementById('telefone').addEventListener('input', function(e) {
    let valor = e.target.value.replace(/\D/g, '');

    if (valor.length > 0) {
        valor = valor.replace(/^(\d{2})(\d)/g, '($1) $2');
        valor = valor.replace(/(\d)(\d{4})$/, '$1-$2');
    }

    e.target.value = valor;
});

// Máscara de CEP
document.getElementById('cep').addEventListener('input', function(e) {
    let valor = e.target.value.replace(/\D/g, '');

    if (valor.length > 0) {
        valor = valor.replace(/(\d{5})(\d)/, '$1-$2');
    }

    e.target.value = valor;
});

/* ===================================
   ENVIO DO FORMULÁRIO
   =================================== */

form.addEventListener('submit', function(e) {
    e.preventDefault();

    // Pegar valores do formulário
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const cpf = document.getElementById('cpf').value;
    const telefone = document.getElementById('telefone').value;
    const dataNascimento = document.getElementById('dataNascimento').value;
    const cep = document.getElementById('cep').value;
    const endereco = document.getElementById('endereco').value;
    const cidade = document.getElementById('cidade').value;
    const estado = document.getElementById('estado').value;

    // Validar todos os campos obrigatórios
    const nomeValido = validarNome(nome);
    const emailValido = validarEmail(email);
    const cpfValido = validarCPF(cpf);
    const telefoneValido = validarTelefone(telefone);
    const dataValida = validarDataNascimento(dataNascimento);
    const cepValido = validarCEP(cep);
    const enderecoValido = validarEndereco(endereco);
    const cidadeValida = validarCidade(cidade);
    const estadoValido = validarEstado(estado);
    const interessesValidos = validarInteresses();
    const termosValido = validarTermos();
    const lgpdValido = validarLGPD();

    // Se algum campo for inválido, não enviar
    if (!nomeValido || !emailValido || !cpfValido || !telefoneValido || !dataValida ||
        !cepValido || !enderecoValido || !cidadeValida || !estadoValido ||
        !interessesValidos || !termosValido || !lgpdValido) {
        alert('Por favor, corrija os erros no formulário antes de enviar.');
        return;
    }

    // Pegar interesses selecionados
    const interesses = [];
    document.querySelectorAll('input[name="interesse"]:checked').forEach(cb => {
        interesses.push(cb.value);
    });

    // Pegar áreas de interesse selecionadas
    const areas = [];
    document.querySelectorAll('input[name="area"]:checked').forEach(cb => {
        areas.push(cb.value);
    });

    // Pegar disponibilidade
    const disponibilidade = document.getElementById('disponibilidade').value;

    // Pegar período selecionado
    const periodoRadio = document.querySelector('input[name="periodo"]:checked');
    const periodo = periodoRadio ? periodoRadio.value : '';

    // Pegar mensagem
    const mensagem = document.getElementById('mensagem').value;

    // Criar objeto com dados do cadastro
    const cadastro = {
        id: Date.now(),
        nome: nome,
        email: email,
        cpf: cpf,
        telefone: telefone,
        dataNascimento: dataNascimento,
        cep: cep,
        endereco: endereco,
        cidade: cidade,
        estado: estado,
        interesses: interesses,
        areas: areas,
        disponibilidade: disponibilidade,
        periodo: periodo,
        mensagem: mensagem,
        dataRegistro: new Date().toLocaleString('pt-BR')
    };

    // Salvar no localStorage
    salvarCadastro(cadastro);

    // Mostrar mensagem de sucesso
    successMessage.classList.add('show');

    // Limpar formulário
    form.reset();

    // Remover classes de validação
    document.querySelectorAll('.error, .success').forEach(el => {
        el.classList.remove('error', 'success');
    });

    // Esconder mensagem após 5 segundos
    setTimeout(() => {
        successMessage.classList.remove('show');
    }, 5000);
});

// Limpar formulário remove mensagem de sucesso
form.addEventListener('reset', function() {
    successMessage.classList.remove('show');
    document.querySelectorAll('.error, .success').forEach(el => {
        el.classList.remove('error', 'success');
    });
    document.querySelectorAll('.error-message').forEach(el => {
        el.classList.remove('show');
    });
});

/* ===================================
   ARMAZENAMENTO LOCAL (localStorage)
   =================================== */

// Salvar cadastro no localStorage
function salvarCadastro(cadastro) {
    // Pegar cadastros existentes
    let cadastros = localStorage.getItem('cadastros');

    if (cadastros) {
        cadastros = JSON.parse(cadastros);
    } else {
        cadastros = [];
    }

    // Adicionar novo cadastro
    cadastros.push(cadastro);

    // Salvar de volta no localStorage
    localStorage.setItem('cadastros', JSON.stringify(cadastros));
}

// Carregar cadastros do localStorage
function carregarCadastros() {
    const listaCadastros = document.getElementById('listaCadastros');
    const totalCadastros = document.getElementById('totalCadastros');

    // Pegar cadastros do localStorage
    let cadastros = localStorage.getItem('cadastros');

    if (cadastros) {
        cadastros = JSON.parse(cadastros);
        totalCadastros.textContent = cadastros.length;

        // Limpar lista
        listaCadastros.innerHTML = '';

        if (cadastros.length === 0) {
            listaCadastros.innerHTML = '<p>Nenhum cadastro encontrado.</p>';
            return;
        }

        // Mostrar cadastros (do mais recente para o mais antigo)
        cadastros.reverse().forEach(cadastro => {
            const div = document.createElement('div');
            div.className = 'cadastro-item';

            // Traduzir valores para exibição
            const interessesTexto = cadastro.interesses && cadastro.interesses.length > 0
                ? cadastro.interesses.join(', ')
                : 'Nenhum';

            const areasTexto = cadastro.areas && cadastro.areas.length > 0
                ? cadastro.areas.join(', ')
                : 'Nenhuma';

            const disponibilidadeTexto = cadastro.disponibilidade || 'Não informado';
            const periodoTexto = cadastro.periodo || 'Não informado';

            div.innerHTML = `
                <p><strong>Nome:</strong> ${cadastro.nome}</p>
                <p><strong>E-mail:</strong> ${cadastro.email}</p>
                <p><strong>CPF:</strong> ${cadastro.cpf}</p>
                <p><strong>Telefone:</strong> ${cadastro.telefone}</p>
                <p><strong>Data de Nascimento:</strong> ${new Date(cadastro.dataNascimento).toLocaleDateString('pt-BR')}</p>
                <p><strong>CEP:</strong> ${cadastro.cep}</p>
                <p><strong>Endereço:</strong> ${cadastro.endereco}</p>
                <p><strong>Cidade:</strong> ${cadastro.cidade}</p>
                <p><strong>Estado:</strong> ${cadastro.estado}</p>
                <p><strong>Interesses:</strong> ${interessesTexto}</p>
                <p><strong>Áreas de Interesse:</strong> ${areasTexto}</p>
                <p><strong>Disponibilidade:</strong> ${disponibilidadeTexto}</p>
                <p><strong>Período:</strong> ${periodoTexto}</p>
                ${cadastro.mensagem ? `<p><strong>Mensagem:</strong> ${cadastro.mensagem}</p>` : ''}
                <p style="color: #6b7280; font-size: 13px; margin-top: 10px;">
                    Cadastrado em: ${cadastro.dataRegistro}
                </p>
            `;
            listaCadastros.appendChild(div);
        });
    } else {
        totalCadastros.textContent = '0';
        listaCadastros.innerHTML = '<p>Nenhum cadastro encontrado.</p>';
    }
}

// Limpar todos os cadastros
document.getElementById('limparCadastros').addEventListener('click', function() {
    if (confirm('Tem certeza que deseja limpar todos os cadastros? Esta ação não pode ser desfeita.')) {
        localStorage.removeItem('cadastros');
        carregarCadastros();
        alert('Todos os cadastros foram removidos.');
    }
});
