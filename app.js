import { LGPD_QUESTIONS, DEFAULT_TASKS, DOCUMENT_TEMPLATES, EDUCATIONAL_INFO } from './data.js';

// ESTADO GLOBAL DO APLICATIVO
let state = {
  companies: [],
  activeCompanyId: null
};

// CONSTANTES E CONFIGURAÇÕES
const CIRCUMFERENCE = 2 * Math.PI * 70; // Circunferência do gauge SVG (raio 70)
const TABS_TITLE_MAP = {
  'dashboard': { title: 'Painel Geral', desc: 'Visão geral do progresso de conformidade.' },
  'diagnostic': { title: 'Diagnóstico LGPD', desc: 'Avalie a maturidade da empresa em proteção de dados.' },
  'roadmap': { title: 'Plano de Ação', desc: 'Lista de tarefas priorizada para adequação.' },
  'datamap': { title: 'Inventário de Dados (RoPA)', desc: 'Mapeamento de fluxos de dados pessoais da empresa.' },
  'docs': { title: 'Central de Documentos', desc: 'Geração de termos, contratos e políticas essenciais.' },
  'edu': { title: 'Guia Educativo', desc: 'Conceitos jurídicos explicados de forma simples.' }
};

// INICIALIZAÇÃO DO APP
document.addEventListener('DOMContentLoaded', () => {
  loadStateFromLocalStorage();
  
  // Se não houver empresas cadastradas, cria uma padrão
  if (state.companies.length === 0) {
    createDemoCompany();
  }

  // Configura os Listeners de Eventos
  setupEventListeners();
  
  // Popula e atualiza os menus e telas
  updateCompanySelector();
  renderEducationalGuide();
  renderDocumentMenu();
  
  // Carrega a aba padrão (Dashboard)
  switchTab('dashboard');
  
  // Renderiza a empresa ativa
  renderActiveCompanyData();
});

// PERSISTÊNCIA (localStorage)
function saveStateToLocalStorage() {
  localStorage.setItem('guialgpd_state', JSON.stringify(state));
}

function loadStateFromLocalStorage() {
  const saved = localStorage.getItem('guialgpd_state');
  if (saved) {
    try {
      state = JSON.parse(saved);
    } catch (e) {
      console.error("Erro ao carregar dados do localStorage, resetando estado.", e);
    }
  }
}

// CRIAÇÃO DE DADOS DE DEMONSTRAÇÃO
function createDemoCompany() {
  const demoId = generateUUID();
  const demoCompany = {
    id: demoId,
    name: "Empresa Demo LTDA",
    cnpj: "12.345.678/0001-90",
    segment: "Tecnologia / SaaS",
    answers: {}, // Nenhuma resposta inicial
    tasks: [],   // Nenhuma tarefa inicial
    datamap: [
      {
        id: generateUUID(),
        processName: "Recrutamento e Seleção",
        subjects: "Candidatos a vagas",
        dataCategories: "Nome completo, CPF, e-mail, telefone, histórico acadêmico e profissional (currículo)",
        purpose: "Avaliação curricular e agendamento de entrevistas",
        legalBasis: "Execução de Contrato",
        sharing: "Plataforma externa de recrutamento (SaaS)",
        retention: "1 ano após o encerramento do processo seletivo"
      },
      {
        id: generateUUID(),
        processName: "Envio de Newsletter de Marketing",
        subjects: "Leads e Visitantes do site",
        dataCategories: "Nome e e-mail",
        purpose: "Envio de ofertas e novidades da empresa",
        legalBasis: "Consentimento",
        sharing: "Nenhum",
        retention: "Até a revogação do consentimento (opt-out)"
      }
    ]
  };

  state.companies.push(demoCompany);
  state.activeCompanyId = demoId;
  saveStateToLocalStorage();
}

// NAVEGAÇÃO DE ABAS
window.switchTab = function(tabId) {
  // Atualiza classes do menu
  document.querySelectorAll('.menu-item').forEach(item => {
    if (item.getAttribute('data-tab') === tabId) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  // Atualiza exibição do conteúdo
  document.querySelectorAll('.tab-content').forEach(content => {
    if (content.id === `tab-${tabId}`) {
      content.classList.add('active');
    } else {
      content.classList.remove('active');
    }
  });

  // Atualiza títulos da barra de topo
  const meta = TABS_TITLE_MAP[tabId] || { title: 'GuiaLGPD', desc: '' };
  document.getElementById('currentTabTitle').textContent = meta.title;
  document.getElementById('currentTabDesc').textContent = meta.desc;

  // Comportamentos específicos de abas ao abrir
  if (tabId === 'dashboard') {
    renderDashboard();
  } else if (tabId === 'diagnostic') {
    initDiagnosticTab();
  } else if (tabId === 'roadmap') {
    renderRoadmap();
  } else if (tabId === 'datamap') {
    renderDataMap();
  } else if (tabId === 'docs') {
    renderActiveDocument();
  }
};

// NOMEAÇÃO DE COMPONENTES E LISTENERS
function setupEventListeners() {
  // Seletor de empresa
  const select = document.getElementById('companySelect');
  select.addEventListener('change', (e) => {
    state.activeCompanyId = e.target.value;
    saveStateToLocalStorage();
    renderActiveCompanyData();
    showToast(`Empresa alterada com sucesso!`, 'success');
  });

  // Botões de empresa
  document.getElementById('btnNewCompany').addEventListener('click', () => {
    document.getElementById('companyForm').reset();
    document.getElementById('editCompanyId').value = '';
    document.getElementById('companyModalTitle').textContent = 'Nova Empresa';
    openModal('companyModal');
  });

  document.getElementById('btnDeleteCompany').addEventListener('click', () => {
    const active = getActiveCompany();
    if (!active) return;
    
    if (confirm(`Tem certeza absoluta de que deseja excluir a empresa "${active.name}" e TODOS os seus dados de conformidade? Esta ação não pode ser desfeita.`)) {
      state.companies = state.companies.filter(c => c.id !== active.id);
      if (state.companies.length > 0) {
        state.activeCompanyId = state.companies[0].id;
      } else {
        createDemoCompany();
      }
      saveStateToLocalStorage();
      updateCompanySelector();
      renderActiveCompanyData();
      showToast(`Empresa excluída com sucesso!`, 'error');
    }
  });

  // Form de empresa
  document.getElementById('companyForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('editCompanyId').value;
    const name = document.getElementById('companyName').value;
    const cnpj = document.getElementById('companyCnpj').value;
    const segment = document.getElementById('companySegment').value;

    if (id) {
      // Editar
      const comp = state.companies.find(c => c.id === id);
      if (comp) {
        comp.name = name;
        comp.cnpj = cnpj;
        comp.segment = segment;
      }
    } else {
      // Criar
      const newId = generateUUID();
      const newComp = {
        id: newId,
        name,
        cnpj,
        segment,
        answers: {},
        tasks: [],
        datamap: []
      };
      state.companies.push(newComp);
      state.activeCompanyId = newId;
    }

    saveStateToLocalStorage();
    closeModal('companyModal');
    updateCompanySelector();
    renderActiveCompanyData();
    showToast(id ? 'Empresa atualizada!' : 'Empresa criada com sucesso!', 'success');
  });

  // Botões de Mapeamento de Dados (RoPA)
  document.getElementById('btnNewFlow').addEventListener('click', () => openFlowModal());
  document.getElementById('btnNewFlowEmpty').addEventListener('click', () => openFlowModal());
  
  document.getElementById('flowForm').addEventListener('submit', (e) => {
    e.preventDefault();
    saveFlow();
  });

  document.getElementById('btnExportRoPA').addEventListener('click', () => exportRoPAToCSV());

  // Botões de Tarefa Customizada
  document.getElementById('btnAddTaskModal').addEventListener('click', () => {
    document.getElementById('taskForm').reset();
    openModal('taskModal');
  });

  document.getElementById('taskForm').addEventListener('submit', (e) => {
    e.preventDefault();
    addCustomTask();
  });

  // Botões de Documentos
  document.getElementById('btnCopyDoc').addEventListener('click', () => copyDocToClipboard());
  document.getElementById('btnDownloadMD').addEventListener('click', () => downloadDocAsMD());
  document.getElementById('btnDownloadHTML').addEventListener('click', () => downloadDocAsHTML());

  // Backup & Importação
  document.getElementById('btnExportBackup').addEventListener('click', () => exportAllData());
  document.getElementById('btnImportBackup').addEventListener('click', () => {
    document.getElementById('importFileInput').click();
  });
  document.getElementById('importFileInput').addEventListener('change', (e) => importAllData(e));

  // Cliques no menu lateral da Sidebar SPA
  document.querySelectorAll('.menu-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const tab = item.getAttribute('data-tab');
      switchTab(tab);
    });
  });
}

// RETORNA A EMPRESA ATIVA
function getActiveCompany() {
  return state.companies.find(c => c.id === state.activeCompanyId);
}

// ATUALIZA SELETOR DE EMPRESAS NO TOPO
function updateCompanySelector() {
  const select = document.getElementById('companySelect');
  select.innerHTML = '';
  
  state.companies.forEach(company => {
    const option = document.createElement('option');
    option.value = company.id;
    option.textContent = company.name;
    if (company.id === state.activeCompanyId) {
      option.selected = true;
    }
    select.appendChild(option);
  });
}

// AÇÕES AO ALTERAR DADOS DA EMPRESA
function renderActiveCompanyData() {
  const company = getActiveCompany();
  if (!company) return;

  // Atualiza crachá de topo
  const badge = document.getElementById('activeCompanyBadge');
  badge.textContent = company.name;
  badge.title = `${company.segment} | CNPJ: ${company.cnpj || 'Não cadastrado'}`;

  // Se estiver em uma aba ativa, re-renderiza ela
  const activeTabItem = document.querySelector('.menu-item.active');
  if (activeTabItem) {
    const tabId = activeTabItem.getAttribute('data-tab');
    switchTab(tabId);
  }
}

// ==========================================
// 1. ABA: DASHBOARD
// ==========================================
function renderDashboard() {
  const company = getActiveCompany();
  if (!company) return;

  const score = calculateComplianceScore(company);
  
  // Atualiza o círculo SVG gauge
  const fill = document.getElementById('dashboardGauge');
  document.getElementById('scoreText').textContent = `${score}%`;
  document.getElementById('resultsScoreVal').textContent = `${score}%`;
  
  // Cálculo do offset da linha
  const offset = CIRCUMFERENCE - (CIRCUMFERENCE * score / 100);
  fill.style.strokeDashoffset = offset;

  // Atualiza estatísticas
  document.getElementById('statMappedFlows').textContent = company.datamap.length;
  
  const totalTasks = company.tasks.length;
  const completedTasks = company.tasks.filter(t => t.status === 'done').length;
  document.getElementById('statPendingTasks').textContent = `${completedTasks} / ${totalTasks}`;

  // Renderiza alertas de risco no dashboard
  const container = document.getElementById('dashboardAlertsContainer');
  container.innerHTML = '';

  const highRisks = [];
  
  // Analisa as respostas de diagnóstico que têm risco 'high' ou 'medium'
  LGPD_QUESTIONS.forEach(q => {
    const savedAnswerIndex = company.answers[q.id];
    if (savedAnswerIndex !== undefined) {
      const selectedOption = q.options[savedAnswerIndex];
      if (selectedOption.risk === 'high' || selectedOption.risk === 'medium') {
        highRisks.push({
          qTitle: q.question,
          risk: selectedOption.risk,
          feedback: selectedOption.feedback
        });
      }
    }
  });

  if (highRisks.length === 0) {
    // Sem riscos detectados (ou diagnóstico ainda não feito)
    const isDiagnosed = Object.keys(company.answers).length > 0;
    
    container.innerHTML = `
      <div class="empty-state" style="padding: 20px 0;">
        <div class="empty-state-icon" style="font-size: 32px;"><i class="fa-solid ${isDiagnosed ? 'fa-circle-check' : 'fa-circle-question'}"></i></div>
        <h3>${isDiagnosed ? 'Tudo sob controle!' : 'Diagnóstico Pendente'}</h3>
        <p>${isDiagnosed ? 'Não foram encontrados pontos de alto risco no seu diagnóstico atual.' : 'Inicie o Diagnóstico LGPD para rastrear riscos e vulnerabilidades na empresa.'}</p>
        ${isDiagnosed ? '' : '<button class="btn btn-primary btn-sm" onclick="switchTab(\'diagnostic\')">Começar Diagnóstico</button>'}
      </div>
    `;
  } else {
    const list = document.createElement('div');
    list.style.display = 'flex';
    list.style.flexDirection = 'column';
    list.style.gap = '12px';

    highRisks.forEach(item => {
      const card = document.createElement('div');
      card.className = 'task-card';
      card.style.borderLeft = `4px solid ${item.risk === 'high' ? 'var(--color-danger)' : 'var(--color-warning)'}`;
      card.innerHTML = `
        <div class="task-content">
          <div class="task-header-row">
            <span class="task-title" style="font-size:14px;">${item.qTitle}</span>
            <span class="risk-badge ${item.risk}">${item.risk === 'high' ? 'Alto Risco' : 'Médio Risco'}</span>
          </div>
          <p class="task-description">${item.feedback}</p>
        </div>
      `;
      list.appendChild(card);
    });

    container.appendChild(list);
  }
}

// CÁLCULO DE SCORE DINÂMICO
function calculateComplianceScore(company) {
  const answersKeys = Object.keys(company.answers);
  if (answersKeys.length === 0) return 0;

  // 1. Score de Diagnóstico (60% do peso)
  let sumScore = 0;
  answersKeys.forEach(qId => {
    const q = LGPD_QUESTIONS.find(x => x.id === qId);
    if (q) {
      const selectedOptionIndex = company.answers[qId];
      const option = q.options[selectedOptionIndex];
      if (option) {
        sumScore += option.score;
      }
    }
  });
  const diagScore = sumScore / answersKeys.length;

  // 2. Score de Checklist (40% do peso)
  let taskScore = 100;
  if (company.tasks.length > 0) {
    const completed = company.tasks.filter(t => t.status === 'done').length;
    taskScore = (completed / company.tasks.length) * 100;
  }

  // Score consolidado aproximado para inteiro
  return Math.round((diagScore * 0.6) + (taskScore * 0.4));
}

// ==========================================
// 2. ABA: DIAGNÓSTICO
// ==========================================
let currentQuestionIndex = 0;

function initDiagnosticTab() {
  const company = getActiveCompany();
  if (!company) return;

  const answersCount = Object.keys(company.answers).length;
  
  const intro = document.getElementById('diagnosticIntro');
  const wizard = document.getElementById('diagnosticWizard');
  const results = document.getElementById('diagnosticResults');

  // Caso o usuário já tenha concluído ou respondido parcialmente, podemos decidir o que exibir.
  if (answersCount === LGPD_QUESTIONS.length) {
    // Exibe resultados
    intro.style.display = 'none';
    wizard.style.display = 'none';
    results.style.display = 'block';
    renderDiagnosticResults();
  } else {
    // Exibe tela inicial
    intro.style.display = 'flex';
    wizard.style.display = 'none';
    results.style.display = 'none';
  }

  // Listener para iniciar diagnóstico
  document.getElementById('btnStartDiagnostic').onclick = () => {
    intro.style.display = 'none';
    wizard.style.display = 'block';
    currentQuestionIndex = 0;
    renderWizardQuestion();
  };

  document.getElementById('btnRestartDiagnostic').onclick = () => {
    if (confirm("Deseja refazer o questionário de diagnóstico? Suas respostas atuais serão limpas.")) {
      company.answers = {};
      // Mantém apenas tarefas customizadas e limpa as geradas pelo diagnóstico anterior
      company.tasks = company.tasks.filter(t => t.custom === true);
      saveStateToLocalStorage();
      
      results.style.display = 'none';
      wizard.style.display = 'block';
      currentQuestionIndex = 0;
      renderWizardQuestion();
    }
  };
}

function renderWizardQuestion() {
  const company = getActiveCompany();
  const q = LGPD_QUESTIONS[currentQuestionIndex];
  
  // Renderiza a barra de progresso no topo
  const progressContainer = document.getElementById('wizardProgressContainer');
  progressContainer.innerHTML = '';
  
  LGPD_QUESTIONS.forEach((qItem, idx) => {
    const step = document.createElement('div');
    step.className = `wizard-step-indicator ${idx === currentQuestionIndex ? 'active' : ''} ${idx < currentQuestionIndex ? 'completed' : ''}`;
    step.textContent = idx + 1;
    progressContainer.appendChild(step);
  });

  // Atualiza barra horizontal do progresso
  const totalSteps = LGPD_QUESTIONS.length;
  const progressPercent = (currentQuestionIndex / (totalSteps - 1)) * 100;
  
  let pBar = document.getElementById('wizardProgressBar');
  if (!pBar) {
    pBar = document.createElement('div');
    pBar.id = 'wizardProgressBar';
    pBar.className = 'wizard-progress-bar';
    progressContainer.appendChild(pBar);
  }
  pBar.style.width = `${progressPercent}%`;

  // Renderiza pergunta e opções
  const wrapper = document.getElementById('wizardQuestionWrapper');
  wrapper.innerHTML = `
    <span class="question-cat-label">${getCategoryName(q.category)}</span>
    <h3 class="question-text">${q.question}</h3>
    <div class="options-list">
      ${q.options.map((opt, oIdx) => {
        const isSelected = company.answers[q.id] === oIdx;
        return `
          <div class="option-card ${isSelected ? 'selected' : ''}" data-index="${oIdx}">
            <div class="option-radio"></div>
            <div class="option-text-wrapper">
              <div class="option-title">${opt.text}</div>
              <div class="option-feedback">${opt.feedback}</div>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;

  // Controla botões Voltar / Avançar
  document.getElementById('btnPrevQuestion').disabled = currentQuestionIndex === 0;
  
  const nextBtn = document.getElementById('btnNextQuestion');
  if (currentQuestionIndex === totalSteps - 1) {
    nextBtn.innerHTML = 'Finalizar <i class="fa-solid fa-check"></i>';
  } else {
    nextBtn.innerHTML = 'Avançar <i class="fa-solid fa-arrow-right"></i>';
  }

  // Adiciona evento de clique nas opções
  wrapper.querySelectorAll('.option-card').forEach(card => {
    card.addEventListener('click', () => {
      const selectedIndex = parseInt(card.getAttribute('data-index'));
      
      // Salva a resposta no estado
      company.answers[q.id] = selectedIndex;
      saveStateToLocalStorage();
      
      // Atualiza visual
      wrapper.querySelectorAll('.option-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
    });
  });

  // Lógica dos botões de controle do wizard
  document.getElementById('btnPrevQuestion').onclick = () => {
    if (currentQuestionIndex > 0) {
      currentQuestionIndex--;
      renderWizardQuestion();
    }
  };

  document.getElementById('btnNextQuestion').onclick = () => {
    // Valida se respondeu à pergunta atual
    if (company.answers[q.id] === undefined) {
      showToast("Por favor, selecione uma opção antes de avançar.", "error");
      return;
    }

    if (currentQuestionIndex < totalSteps - 1) {
      currentQuestionIndex++;
      renderWizardQuestion();
    } else {
      // Conclui e processa as tarefas geradas
      generateDiagnosticTasks(company);
      document.getElementById('diagnosticWizard').style.display = 'none';
      document.getElementById('diagnosticResults').style.display = 'block';
      renderDiagnosticResults();
      showToast("Diagnóstico de privacidade concluído com sucesso!", "success");
    }
  };
}

// PROCESSA E GERA TAREFAS COM BASE NAS RESPOSTAS
function generateDiagnosticTasks(company) {
  const generatedTaskIds = new Set();
  
  // Mapeia todas as opções selecionadas e adiciona as tarefas correspondentes
  LGPD_QUESTIONS.forEach(q => {
    const ansIdx = company.answers[q.id];
    if (ansIdx !== undefined) {
      const selectedOption = q.options[ansIdx];
      if (selectedOption && selectedOption.taskIds) {
        selectedOption.taskIds.forEach(tId => generatedTaskIds.add(tId));
      }
    }
  });

  // Filtra as tarefas antigas que foram geradas automaticamente pelo diagnóstico, 
  // mantendo apenas as customizadas (custom === true)
  const customTasks = company.tasks.filter(t => t.custom === true);
  
  // Cria a nova lista de tarefas com base nas regras do diagnóstico
  const newDiagTasks = [];
  generatedTaskIds.forEach(tId => {
    const baseTask = DEFAULT_TASKS[tId];
    if (baseTask) {
      newDiagTasks.push({
        id: baseTask.id,
        title: baseTask.title,
        description: baseTask.description,
        category: baseTask.category,
        priority: baseTask.priority,
        status: "todo",
        custom: false
      });
    }
  });

  // Une as listas e salva
  company.tasks = [...customTasks, ...newDiagTasks];
  saveStateToLocalStorage();
}

// RENDERIZA RESULTADOS
function renderDiagnosticResults() {
  const company = getActiveCompany();
  if (!company) return;

  const score = calculateComplianceScore(company);
  document.getElementById('resultsScoreVal').textContent = `${score}%`;

  // Calcula notas por categorias
  const categories = ['profile', 'legal_basis', 'rights', 'security', 'governance'];
  const catContainer = document.getElementById('resultsCategoriesContainer');
  catContainer.innerHTML = '';

  categories.forEach(cat => {
    const qOfCat = LGPD_QUESTIONS.filter(q => q.category === cat);
    if (qOfCat.length === 0) return;

    let catSum = 0;
    let answeredCount = 0;
    qOfCat.forEach(q => {
      const idx = company.answers[q.id];
      if (idx !== undefined) {
        catSum += q.options[idx].score;
        answeredCount++;
      }
    });

    const catAvg = answeredCount > 0 ? Math.round(catSum / answeredCount) : 0;
    
    // Status visual
    let color = 'var(--color-danger)';
    if (catAvg >= 80) color = 'var(--color-success)';
    else if (catAvg >= 50) color = 'var(--color-warning)';

    const row = document.createElement('div');
    row.style.display = 'flex';
    row.style.justifyContent = 'space-between';
    row.style.alignItems = 'center';
    row.style.padding = '8px 0';
    row.style.borderBottom = '1px solid rgba(255, 255, 255, 0.05)';
    row.innerHTML = `
      <span style="font-weight: 500; font-size: 14px;">${getCategoryName(cat)}</span>
      <span style="font-weight: 700; color: ${color};">${catAvg}%</span>
    `;
    catContainer.appendChild(row);
  });
}

// ==========================================
// 3. ABA: PLANO DE AÇÃO (ROADMAP)
// ==========================================
function renderRoadmap() {
  const company = getActiveCompany();
  if (!company) return;

  const container = document.getElementById('roadmapContent');
  container.innerHTML = '';

  if (company.tasks.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon"><i class="fa-solid fa-circle-question"></i></div>
        <h3>Sem tarefas pendentes</h3>
        <p>Realize o diagnóstico de maturidade ou clique em "Adicionar Tarefa Customizada" para montar seu plano de ação.</p>
        <button class="btn btn-primary" onclick="switchTab('diagnostic')">Realizar Diagnóstico</button>
      </div>
    `;
    return;
  }

  // Agrupa tarefas por categoria
  const categories = {
    profile: [],
    legal_basis: [],
    rights: [],
    security: [],
    governance: []
  };

  company.tasks.forEach(task => {
    if (categories[task.category]) {
      categories[task.category].push(task);
    } else {
      categories.governance.push(task); // Fallback
    }
  });

  // Renderiza cada categoria que contenha tarefas
  Object.keys(categories).forEach(catKey => {
    const list = categories[catKey];
    if (list.length === 0) return;

    const group = document.createElement('div');
    group.className = 'task-category-group';
    
    group.innerHTML = `
      <h4 class="category-title">${getCategoryName(catKey)}</h4>
      <div class="tasks-list">
        <!-- Tarefas inseridas dinamicamente -->
      </div>
    `;

    const listContainer = group.querySelector('.tasks-list');

    list.forEach(task => {
      const isDone = task.status === 'done';
      const taskCard = document.createElement('div');
      taskCard.className = `task-card ${isDone ? 'completed' : ''}`;
      
      taskCard.innerHTML = `
        <div class="task-checkbox ${isDone ? 'checked' : ''}" data-id="${task.id}"></div>
        <div class="task-content">
          <div class="task-header-row">
            <span class="task-title">${task.title}</span>
            <div style="display:flex; align-items:center; gap:8px;">
              <span class="risk-badge ${task.priority === 'high' ? 'high' : task.priority === 'medium' ? 'medium' : 'low'}">
                ${task.priority === 'high' ? 'Alta' : task.priority === 'medium' ? 'Média' : 'Baixa'}
              </span>
              ${task.custom ? `<button class="icon-btn delete" data-id="${task.id}" title="Excluir tarefa"><i class="fa-solid fa-trash"></i></button>` : ''}
            </div>
          </div>
          <p class="task-description">${task.description}</p>
        </div>
      `;

      // Evento de marcar checkbox
      taskCard.querySelector('.task-checkbox').addEventListener('click', () => {
        toggleTaskStatus(task.id);
      });

      // Evento de deletar tarefa customizada
      if (task.custom) {
        taskCard.querySelector('.icon-btn.delete').addEventListener('click', (e) => {
          e.stopPropagation();
          deleteCustomTask(task.id);
        });
      }

      listContainer.appendChild(taskCard);
    });

    container.appendChild(group);
  });
}

function toggleTaskStatus(taskId) {
  const company = getActiveCompany();
  const task = company.tasks.find(t => t.id === taskId);
  if (task) {
    task.status = task.status === 'done' ? 'todo' : 'done';
    saveStateToLocalStorage();
    renderRoadmap();
    showToast(task.status === 'done' ? 'Tarefa concluída!' : 'Tarefa reativada.', 'success');
  }
}

function addCustomTask() {
  const company = getActiveCompany();
  if (!company) return;

  const title = document.getElementById('taskTitle').value;
  const description = document.getElementById('taskDesc').value;
  const category = document.getElementById('taskCategory').value;
  const priority = document.getElementById('taskPriority').value;

  const newTask = {
    id: generateUUID(),
    title,
    description,
    category,
    priority,
    status: 'todo',
    custom: true
  };

  company.tasks.push(newTask);
  saveStateToLocalStorage();
  closeModal('taskModal');
  renderRoadmap();
  showToast('Tarefa customizada adicionada!', 'success');
}

function deleteCustomTask(taskId) {
  const company = getActiveCompany();
  if (!company) return;

  if (confirm("Deseja realmente excluir esta tarefa customizada?")) {
    company.tasks = company.tasks.filter(t => t.id !== taskId);
    saveStateToLocalStorage();
    renderRoadmap();
    showToast('Tarefa excluída.', 'success');
  }
}

// ==========================================
// 4. ABA: INVENTÁRIO DE DADOS (DATA MAPPING)
// ==========================================
function renderDataMap() {
  const company = getActiveCompany();
  if (!company) return;

  const emptyState = document.getElementById('datamapEmptyState');
  const tableContainer = document.getElementById('datamapTableContainer');
  const tbody = document.getElementById('datamapTableBody');

  if (company.datamap.length === 0) {
    emptyState.style.display = 'flex';
    tableContainer.style.display = 'none';
    return;
  }

  emptyState.style.display = 'none';
  tableContainer.style.display = 'block';
  tbody.innerHTML = '';

  company.datamap.forEach(flow => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td style="font-weight:600;">${flow.processName}</td>
      <td>${flow.subjects}</td>
      <td style="max-width:200px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${flow.dataCategories}">${flow.dataCategories}</td>
      <td>${flow.purpose}</td>
      <td><span class="risk-badge low" style="font-size:11px; white-space:nowrap;">${flow.legalBasis}</span></td>
      <td>${flow.sharing || '-'}</td>
      <td>
        <div class="action-btns">
          <button class="icon-btn edit" data-id="${flow.id}" title="Editar fluxo"><i class="fa-solid fa-pen"></i></button>
          <button class="icon-btn delete" data-id="${flow.id}" title="Excluir fluxo"><i class="fa-solid fa-trash-can"></i></button>
        </div>
      </td>
    `;

    // Edição e deleção do fluxo
    tr.querySelector('.icon-btn.edit').onclick = () => openFlowModal(flow.id);
    tr.querySelector('.icon-btn.delete').onclick = () => deleteFlow(flow.id);

    tbody.appendChild(tr);
  });
}

function openFlowModal(flowId = null) {
  document.getElementById('flowForm').reset();
  const modal = document.getElementById('flowModal');
  
  if (flowId) {
    // Modo Edição
    const company = getActiveCompany();
    const flow = company.datamap.find(f => f.id === flowId);
    if (flow) {
      document.getElementById('editFlowId').value = flow.id;
      document.getElementById('flowProcessName').value = flow.processName;
      document.getElementById('flowSubjects').value = flow.subjects;
      document.getElementById('flowDataCategories').value = flow.dataCategories;
      document.getElementById('flowPurpose').value = flow.purpose;
      document.getElementById('flowLegalBasis').value = flow.legalBasis;
      document.getElementById('flowSharing').value = flow.sharing || '';
      document.getElementById('flowRetention').value = flow.retention || '';
      document.getElementById('flowModalTitle').textContent = 'Editar Fluxo de Dados';
    }
  } else {
    // Modo Criação
    document.getElementById('editFlowId').value = '';
    document.getElementById('flowModalTitle').textContent = 'Registrar Fluxo de Dados';
  }

  openModal('flowModal');
}

function saveFlow() {
  const company = getActiveCompany();
  if (!company) return;

  const id = document.getElementById('editFlowId').value;
  const processName = document.getElementById('flowProcessName').value;
  const subjects = document.getElementById('flowSubjects').value;
  const dataCategories = document.getElementById('flowDataCategories').value;
  const purpose = document.getElementById('flowPurpose').value;
  const legalBasis = document.getElementById('flowLegalBasis').value;
  const sharing = document.getElementById('flowSharing').value;
  const retention = document.getElementById('flowRetention').value;

  if (id) {
    // Editar existente
    const flow = company.datamap.find(f => f.id === id);
    if (flow) {
      flow.processName = processName;
      flow.subjects = subjects;
      flow.dataCategories = dataCategories;
      flow.purpose = purpose;
      flow.legalBasis = legalBasis;
      flow.sharing = sharing;
      flow.retention = retention;
    }
  } else {
    // Criar novo
    const newFlow = {
      id: generateUUID(),
      processName,
      subjects,
      dataCategories,
      purpose,
      legalBasis,
      sharing,
      retention
    };
    company.datamap.push(newFlow);
  }

  saveStateToLocalStorage();
  closeModal('flowModal');
  renderDataMap();
  showToast(id ? 'Fluxo atualizado com sucesso!' : 'Fluxo de dados registrado!', 'success');
}

function deleteFlow(flowId) {
  const company = getActiveCompany();
  if (!company) return;

  if (confirm("Deseja realmente remover este fluxo de dados pessoal do seu inventário?")) {
    company.datamap = company.datamap.filter(f => f.id !== flowId);
    saveStateToLocalStorage();
    renderDataMap();
    showToast('Fluxo excluído.', 'success');
  }
}

// EXPORTAR FLUXOS DE DADOS PARA CSV (FÁCIL LEITURA NO EXCEL)
function exportRoPAToCSV() {
  const company = getActiveCompany();
  if (!company || company.datamap.length === 0) {
    showToast('Não há dados para exportar.', 'error');
    return;
  }

  let csvContent = "data:text/csv;charset=utf-8,\uFEFF"; // Adiciona BOM para caracteres especiais do Português no Excel
  csvContent += "Nome do Processo;Categoria de Titulares;Dados Coletados;Finalidade;Base Legal;Compartilhamento;Prazo Retenção\n";

  company.datamap.forEach(f => {
    // Escapa aspas duplas internas e delimita as células
    const row = [
      f.processName,
      f.subjects,
      f.dataCategories,
      f.purpose,
      f.legalBasis,
      f.sharing || 'Nenhum',
      f.retention || 'Nenhum'
    ].map(text => `"${text.replace(/"/g, '""')}"`).join(';');
    
    csvContent += row + "\n";
  });

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", `RoPA_${company.name.replace(/\s+/g, '_')}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showToast('Inventário CSV baixado com sucesso!', 'success');
}

// ==========================================
// 5. ABA: DOCUMENTOS
// ==========================================
let activeDocTemplateKey = 'privacy_policy';

function renderDocumentMenu() {
  const menu = document.getElementById('documentMenu');
  menu.innerHTML = '';

  Object.keys(DOCUMENT_TEMPLATES).forEach(key => {
    const template = DOCUMENT_TEMPLATES[key];
    const item = document.createElement('div');
    item.className = `doc-menu-item ${key === activeDocTemplateKey ? 'active' : ''}`;
    item.innerHTML = `
      <div class="doc-menu-item-title">${template.title}</div>
      <div class="doc-menu-item-desc">${template.description}</div>
    `;

    item.addEventListener('click', () => {
      activeDocTemplateKey = key;
      renderDocumentMenu();
      renderActiveDocument();
    });

    menu.appendChild(item);
  });
}

function renderActiveDocument() {
  const company = getActiveCompany();
  if (!company) return;

  const template = DOCUMENT_TEMPLATES[activeDocTemplateKey];
  const formContainer = document.getElementById('docEditorForm');
  formContainer.innerHTML = '';

  if (!template) return;

  // Preenche dados padrão baseados nas informações da empresa ativa
  const defaultValues = {
    // Mapeamento automático dos campos comuns
    company_name: company.name,
    company_cnpj: company.cnpj || '',
    dpo_name: '',
    dpo_email: '',
    data_collected: '',
    purpose: '',
    
    // Tenta ler dos campos salvos caso já tenhamos formulário preenchido antes (salvar localmente)
    ...company.documentFields?.[activeDocTemplateKey]
  };

  // Se a empresa já tiver respondido certas perguntas no diagnóstico, tenta usar para preencher dados
  if (!defaultValues.dpo_name && company.answers.dpo_presence === 0) {
    defaultValues.dpo_name = "Veja canal público"; // valor ilustrativo
  }

  // Gera formulário de campos do template
  template.fields.forEach(field => {
    const group = document.createElement('div');
    group.className = 'form-group';
    
    // Identifica o valor padrão
    let val = '';
    if (field.id.includes('company_name')) val = defaultValues.company_name;
    else if (field.id.includes('company_cnpj')) val = defaultValues.company_cnpj;
    else if (field.id.includes('dpo_name')) val = defaultValues.dpo_name;
    else if (field.id.includes('dpo_email')) val = defaultValues.dpo_email;
    else val = defaultValues[field.id.replace(/^(pp_|cf_|dpo_|ripd_)/, '')] || '';

    // Elemento HTML de acordo com o tipo
    let inputHtml = '';
    if (field.type === 'textarea') {
      inputHtml = `<textarea id="${field.id}" class="form-control doc-input" placeholder="${field.placeholder}" rows="3">${val}</textarea>`;
    } else {
      inputHtml = `<input type="${field.type}" id="${field.id}" class="form-control doc-input" placeholder="${field.placeholder}" value="${val}">`;
    }

    group.innerHTML = `
      <label for="${field.id}">${field.label}</label>
      ${inputHtml}
    `;

    formContainer.appendChild(group);
  });

  // Evento para atualizar o preview conforme digita
  const inputs = formContainer.querySelectorAll('.doc-input');
  inputs.forEach(input => {
    input.addEventListener('input', () => {
      updateDocumentPreview();
      // Salva os valores no estado da empresa ativa para persistência
      saveDocumentFields(company);
    });
  });

  // Atualiza visualização inicial
  updateDocumentPreview();
}

function saveDocumentFields(company) {
  if (!company.documentFields) company.documentFields = {};
  if (!company.documentFields[activeDocTemplateKey]) company.documentFields[activeDocTemplateKey] = {};

  const template = DOCUMENT_TEMPLATES[activeDocTemplateKey];
  template.fields.forEach(field => {
    const input = document.getElementById(field.id);
    if (input) {
      company.documentFields[activeDocTemplateKey][field.id] = input.value;
    }
  });

  saveStateToLocalStorage();
}

function getCollectedFieldValues() {
  const template = DOCUMENT_TEMPLATES[activeDocTemplateKey];
  const values = {};
  template.fields.forEach(field => {
    const input = document.getElementById(field.id);
    values[field.id] = input ? input.value : '';
  });
  return values;
}

function updateDocumentPreview() {
  const template = DOCUMENT_TEMPLATES[activeDocTemplateKey];
  if (!template) return;

  const values = getCollectedFieldValues();
  const text = template.generate(values);
  
  const preview = document.getElementById('docPreviewArea');
  preview.textContent = text;
}

// AÇÕES DA CENTRAL DE DOCUMENTOS
function copyDocToClipboard() {
  const text = document.getElementById('docPreviewArea').textContent;
  navigator.clipboard.writeText(text).then(() => {
    showToast('Documento copiado para a área de transferência!', 'success');
  }).catch(() => {
    showToast('Falha ao copiar documento.', 'error');
  });
}

function downloadDocAsMD() {
  const text = document.getElementById('docPreviewArea').textContent;
  const blob = new Blob([text], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  
  const a = document.createElement('a');
  a.href = url;
  a.download = `${activeDocTemplateKey}_${getActiveCompany().name.replace(/\s+/g, '_')}.md`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  showToast('Documento Markdown baixado!', 'success');
}

function downloadDocAsHTML() {
  const text = document.getElementById('docPreviewArea').textContent;
  
  // Conversor simples de Markdown para HTML básico para fins de portabilidade
  let html = text
    .replace(/^# (.*$)/gim, '<h1>$1</h1>')
    .replace(/^## (.*$)/gim, '<h2>$1</h2>')
    .replace(/^### (.*$)/gim, '<h3>$1</h3>')
    .replace(/^\* (.*$)/gim, '<li>$1</li>')
    .replace(/^\> (.*$)/gim, '<blockquote>$1</blockquote>')
    .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
    .replace(/\n$/gim, '<br />');

  // Adiciona tags básicas de container HTML
  const finalHTML = `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>${DOCUMENT_TEMPLATES[activeDocTemplateKey].title}</title>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; max-width: 800px; margin: 40px auto; padding: 20px; color: #333; }
    h1 { color: #1e3a8a; border-bottom: 2px solid #e2e8f0; padding-bottom: 10px; }
    h2 { color: #2563eb; margin-top: 30px; }
    blockquote { background-color: #f8fafc; border-left: 4px solid #6366f1; padding: 10px 20px; margin: 20px 0; }
    li { margin-bottom: 8px; }
  </style>
</head>
<body>
  ${html}
</body>
</html>
  `;

  const blob = new Blob([finalHTML], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  
  const a = document.createElement('a');
  a.href = url;
  a.download = `${activeDocTemplateKey}_${getActiveCompany().name.replace(/\s+/g, '_')}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  showToast('Documento HTML baixado!', 'success');
}

// ==========================================
// 6. ABA: GUIA EDUCATIVO
// ==========================================
function renderEducationalGuide() {
  const basesContainer = document.getElementById('eduBasesContainer');
  basesContainer.innerHTML = '';
  
  EDUCATIONAL_INFO.legalBases.forEach((base, idx) => {
    const card = document.createElement('div');
    card.style.background = 'rgba(255, 255, 255, 0.02)';
    card.style.border = '1px solid var(--border-color)';
    card.style.borderRadius = '8px';
    card.style.padding = '12px 16px';
    card.innerHTML = `
      <div style="font-weight:700; color:#c084fc; font-size:14px; margin-bottom:4px;">${idx + 1}. ${base.name}</div>
      <p style="font-size:13px; color:var(--text-secondary); line-height:1.4;">${base.desc}</p>
    `;
    basesContainer.appendChild(card);
  });

  const principlesContainer = document.getElementById('eduPrinciplesContainer');
  principlesContainer.innerHTML = '';

  EDUCATIONAL_INFO.principles.forEach((p, idx) => {
    const card = document.createElement('div');
    card.style.background = 'rgba(255, 255, 255, 0.02)';
    card.style.border = '1px solid var(--border-color)';
    card.style.borderRadius = '8px';
    card.style.padding = '12px 16px';
    card.innerHTML = `
      <div style="font-weight:700; color:#38bdf8; font-size:14px; margin-bottom:4px;">${idx + 1}. ${p.name}</div>
      <p style="font-size:13px; color:var(--text-secondary); line-height:1.4;">${p.desc}</p>
    `;
    principlesContainer.appendChild(card);
  });
}

// ==========================================
// BACKUP GERAL (EXPORTAÇÃO/IMPORTAÇÃO JSON)
// ==========================================
function exportAllData() {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", "GuiaLGPD_Backup.json");
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  document.body.removeChild(downloadAnchor);
  showToast('Backup do banco exportado com sucesso!', 'success');
}

function importAllData(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const importedState = JSON.parse(e.target.result);
      
      // Valida estrutura simples
      if (importedState && Array.isArray(importedState.companies) && importedState.activeCompanyId) {
        state = importedState;
        saveStateToLocalStorage();
        updateCompanySelector();
        renderActiveCompanyData();
        showToast('Banco de dados restaurado com sucesso!', 'success');
      } else {
        showToast('Estrutura de arquivo inválida.', 'error');
      }
    } catch (err) {
      showToast('Erro ao processar arquivo JSON.', 'error');
    }
  };
  reader.readAsText(file);
}

// ==========================================
// AJUDANTES DE MODAIS
// ==========================================
window.openModal = function(modalId) {
  document.getElementById(modalId).classList.add('active');
};

window.closeModal = function(modalId) {
  document.getElementById(modalId).classList.remove('active');
};

// ==========================================
// SISTEMA DE TOASTS
// ==========================================
function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  let icon = 'fa-circle-check';
  if (type === 'error') icon = 'fa-triangle-exclamation';
  
  toast.innerHTML = `
    <i class="fa-solid ${icon}"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);
  
  // Autodestruição
  setTimeout(() => {
    toast.style.animation = 'slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) reverse';
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3000);
}

// AUXILIARES COMUNS
function generateUUID() {
  return 'uuid-' + Math.random().toString(36).substring(2, 11) + '-' + Math.random().toString(36).substring(2, 11);
}

function getCategoryName(category) {
  const catNames = {
    'profile': 'Perfil & Escopo',
    'legal_basis': 'Bases Legais',
    'rights': 'Direitos dos Titulares',
    'security': 'Segurança da Informação',
    'governance': 'Governança & DPO'
  };
  return catNames[category] || category;
}
