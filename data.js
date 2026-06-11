// Banco de dados e templates para o GuiaLGPD

export const LGPD_QUESTIONS = [
  // Categoria: Perfil e Escopo
  {
    id: "profile_size",
    category: "profile",
    question: "Qual é o porte da sua empresa?",
    options: [
      {
        text: "Microempresa (ME) ou Empresa de Pequeno Porte (EPP)",
        score: 100,
        risk: "low",
        feedback: "A ANPD (Autoridade Nacional de Proteção de Dados) possui regras simplificadas de conformidade para agentes de pequeno porte (Resolução CD/ANPD nº 2/2022), o que flexibiliza certas obrigações como a nomeação de DPO.",
        taskIds: ["task_app_small_provider"]
      },
      {
        text: "Média Empresa",
        score: 100,
        risk: "low",
        feedback: "Empresas de médio porte geralmente precisam de uma estrutura formalizada de governança, mas em escala menor do que grandes corporações.",
        taskIds: ["task_dpo_appointment", "task_staff_training"]
      },
      {
        text: "Grande Empresa / Corporação",
        score: 100,
        risk: "low",
        feedback: "Grandes empresas lidam com grandes volumes de dados e requerem um DPO formal, canal de atendimento robusto e Relatórios de Impacto (RIPD/DPIA) frequentes.",
        taskIds: ["task_dpo_appointment", "task_staff_training", "task_ripd_policy"]
      }
    ]
  },
  {
    id: "profile_sensitive_data",
    category: "profile",
    question: "A sua empresa realiza o tratamento de dados pessoais sensíveis (como dados de saúde, biometria, opinião política, convicção religiosa, dados de menores de idade)?",
    options: [
      {
        text: "Não, tratamos apenas dados cadastrais comuns (nome, e-mail, telefone, etc.)",
        score: 100,
        risk: "low",
        feedback: "O risco regulatório é menor, mas as obrigações gerais da LGPD ainda se aplicam a todos os dados pessoais.",
        taskIds: []
      },
      {
        text: "Sim, tratamos dados sensíveis esporadicamente ou em pequeno volume",
        score: 70,
        risk: "medium",
        feedback: "O tratamento de dados sensíveis exige medidas extras de segurança, consentimento específico (quando aplicável) ou base legal muito robusta.",
        taskIds: ["task_sensitive_data_security", "task_consent_sensitive"]
      },
      {
        text: "Sim, o tratamento de dados sensíveis ou de menores faz parte do core business da empresa",
        score: 40,
        risk: "high",
        feedback: "Alto risco. A empresa deve obrigatoriamente realizar Relatório de Impacto à Proteção de Dados (RIPD) e adotar controles rígidos de segurança da informação.",
        taskIds: ["task_sensitive_data_security", "task_consent_sensitive", "task_ripd_generate", "task_dpo_appointment"]
      }
    ]
  },
  
  // Categoria: Bases Legais e Consentimento
  {
    id: "legal_bases_mapping",
    category: "legal_basis",
    question: "A empresa sabe exatamente qual é a base legal (ex: execução de contrato, cumprimento de obrigação legal, consentimento, legítimo interesse) que justifica cada dado pessoal coletado?",
    options: [
      {
        text: "Sim, mapeamos todas as coletas de dados e associamos cada uma à sua base legal correta",
        score: 100,
        risk: "low",
        feedback: "Excelente! Esta é a base do 'Registro de Operações de Tratamento de Dados' (RoPA), exigido pelo artigo 37 da LGPD.",
        taskIds: []
      },
      {
        text: "Parcialmente, sabemos em alguns casos, mas não temos isso formalizado ou documentado",
        score: 50,
        risk: "medium",
        feedback: "Coletar dados sem uma base legal definida é uma infração grave. É preciso documentar essa relação.",
        taskIds: ["task_data_mapping_project"]
      },
      {
        text: "Não, coletamos os dados porque são necessários para a operação, sem verificar bases legais",
        score: 10,
        risk: "high",
        feedback: "Alto risco de ilegalidade nas operações de tratamento de dados. Um mapeamento urgente é necessário.",
        taskIds: ["task_data_mapping_project", "task_legal_bases_audit"]
      }
    ]
  },
  {
    id: "consent_obtaining",
    category: "legal_basis",
    question: "Quando a empresa utiliza o 'Consentimento' como base legal, como ele é obtido e registrado?",
    options: [
      {
        text: "De forma clara, livre, específica e informada, com registro digital ou físico que prova a autorização",
        score: 100,
        risk: "low",
        feedback: "Perfeito. O consentimento deve ser uma manifestação ativa (opt-in). Termos pré-assinalados ou consentimento tácito não são válidos.",
        taskIds: []
      },
      {
        text: "Usamos caixas de seleção pré-marcadas ou termos genéricos de 'aceito as condições'",
        score: 40,
        risk: "medium",
        feedback: "Opções pré-marcadas violam o princípio do consentimento livre e informado. O usuário deve marcar ativamente a opção.",
        taskIds: ["task_consent_opt_in_fix", "task_consent_form_update"]
      },
      {
        text: "Não pedimos ou não registramos o consentimento dos titulares dos dados",
        score: 10,
        risk: "high",
        feedback: "Se você trata dados que dependem de consentimento (como marketing direto sem relacionamento prévio) sem autorização, a atividade está irregular.",
        taskIds: ["task_consent_form_update", "task_consent_audit"]
      }
    ]
  },

  // Categoria: Direitos dos Titulares
  {
    id: "rights_channel",
    category: "rights",
    question: "A empresa possui um canal público e facilitado (ex: e-mail específico, formulário na web) para que os clientes e usuários possam exercer seus direitos (como exclusão, correção e acesso aos dados)?",
    options: [
      {
        text: "Sim, temos um canal divulgado em nossa Política de Privacidade e um procedimento para responder no prazo legal",
        score: 100,
        risk: "low",
        feedback: "Ótimo. O titular tem o direito de obter informações e requisitar exclusões de forma gratuita e facilitada.",
        taskIds: []
      },
      {
        text: "Temos um e-mail geral de contato, mas não um canal dedicado ou processo estruturado para responder a isso",
        score: 50,
        risk: "medium",
        feedback: "O prazo para resposta simplificada é imediato e para resposta completa é de até 15 dias. Sem um fluxo definido, a empresa pode estourar este prazo.",
        taskIds: ["task_create_dpo_channel", "task_titulares_workflow"]
      },
      {
        text: "Não temos nenhum canal divulgado e nunca recebemos ou processamos solicitações desse tipo",
        score: 0,
        risk: "high",
        feedback: "Uma denúncia à ANPD ou ao Procon por falta de atendimento aos direitos dos titulares pode gerar sanções administrativas.",
        taskIds: ["task_create_dpo_channel", "task_titulares_workflow"]
      }
    ]
  },

  // Categoria: Segurança e Incidentes
  {
    id: "security_measures",
    category: "security",
    question: "Quais medidas de segurança técnica são adotadas para proteger os dados pessoais armazenados pela empresa?",
    options: [
      {
        text: "Controles de acesso restritos, criptografia de dados confidenciais, antivírus corporativo, backups regulares e firewalls",
        score: 100,
        risk: "low",
        feedback: "Excelente nível de proteção técnica. Garante os princípios de segurança e confidencialidade.",
        taskIds: []
      },
      {
        text: "Medidas básicas (como senhas nos computadores), mas sem criptografia, backups formais ou políticas claras de acesso",
        score: 50,
        risk: "medium",
        feedback: "Risco moderado. A falta de backups testados e de criptografia para dados confidenciais aumenta a vulnerabilidade a sequestros de dados (ransomware).",
        taskIds: ["task_security_policy_write", "task_backup_schedule"]
      },
      {
        text: "Não possuímos controles de segurança formalizados, compartilhamos senhas ou usamos apenas contas de administrador genéricas",
        score: 10,
        risk: "high",
        feedback: "Vulnerabilidade extrema. O vazamento de dados é um risco iminente, o que pode resultar em multas pesadas e danos à reputação.",
        taskIds: ["task_security_policy_write", "task_backup_schedule", "task_restrict_access"]
      }
    ]
  },
  {
    id: "incident_response",
    category: "security",
    question: "A empresa possui um plano de resposta a incidentes de segurança (vazamento de dados, invasão de sistemas, perda física de arquivos)?",
    options: [
      {
        text: "Sim, documentado e com papéis definidos sobre como investigar, mitigar e notificar a ANPD e os titulares",
        score: 100,
        risk: "low",
        feedback: "Muito bom. Em caso de incidente de segurança relevante, a ANPD exige a notificação em prazo razoável (geralmente até 2 dias úteis).",
        taskIds: []
      },
      {
        text: "Sabemos o que fazer informalmente, mas não temos um plano escrito ou simulação de incidentes",
        score: 40,
        risk: "medium",
        feedback: "Sob pressão de um ataque cibernético, a falta de um plano escrito causa atrasos na tomada de decisões essenciais.",
        taskIds: ["task_incident_plan_write"]
      },
      {
        text: "Não temos ideia de como agir ou quem notificar em caso de vazamento de dados",
        score: 0,
        risk: "high",
        feedback: "Risco regulatório altíssimo. Ocultar ou demorar para relatar um vazamento grave agrava a punição da ANPD.",
        taskIds: ["task_incident_plan_write", "task_incident_team_setup"]
      }
    ]
  },

  // Categoria: DPO e Governança
  {
    id: "dpo_presence",
    category: "governance",
    question: "A empresa já indicou um Encarregado pelo Tratamento de Dados Pessoais (DPO - Data Protection Officer)?",
    options: [
      {
        text: "Sim, temos um DPO (interno ou terceirizado - DPO as a Service) nomeado e seu contato está público",
        score: 100,
        risk: "low",
        feedback: "Conformidade total com o Art. 41 da LGPD. O DPO é o canal de comunicação entre a empresa, os titulares e a ANPD.",
        taskIds: []
      },
      {
        text: "Não indicamos, mas nossa empresa se enquadra na dispensa de DPO da ANPD (Micro e Pequenas Empresas)",
        score: 95,
        risk: "low",
        feedback: "Embora dispensado da nomeação formal de DPO, a empresa ainda deve disponibilizar um canal para atender o titular (Art. 5º da Resolução nº 2/2022).",
        taskIds: ["task_create_dpo_channel"]
      },
      {
        text: "Não indicamos DPO ainda, mas somos uma média/grande empresa obrigada a ter um",
        score: 20,
        risk: "high",
        feedback: "Infração direta ao artigo 41 da LGPD. A indicação de um profissional de privacidade é obrigatória para o seu perfil corporativo.",
        taskIds: ["task_dpo_appointment"]
      }
    ]
  },
  {
    id: "third_parties_contracts",
    category: "governance",
    question: "Os contratos com fornecedores e terceiros (ex: software de RH, hospedagem em nuvem, contabilidade externa) contêm cláusulas específicas de proteção de dados?",
    options: [
      {
        text: "Sim, revisamos os contratos principais e incluímos cláusulas de responsabilidade LGPD (Operador x Controlador)",
        score: 100,
        risk: "low",
        feedback: "Excelente controle de governança. Evita a corresponsabilidade solidária injusta em caso de falha exclusiva do parceiro.",
        taskIds: []
      },
      {
        text: "Apenas alguns fornecedores maiores possuem essas cláusulas nos contratos padrão deles",
        score: 50,
        risk: "medium",
        feedback: "Parcialmente protegido. É necessário ter cláusulas em todos os parceiros que tratam dados pessoais em seu nome.",
        taskIds: ["task_contract_addendum_review"]
      },
      {
        text: "Não, nossos contratos de fornecedores não tratam de proteção de dados pessoais",
        score: 10,
        risk: "high",
        feedback: "Se o seu fornecedor vazar dados dos seus clientes, você poderá responder solidariamente perante a ANPD e a justiça civil.",
        taskIds: ["task_contract_addendum_review", "task_vendor_dpa_template"]
      }
    ]
  },
  {
    id: "privacy_policy_presence",
    category: "governance",
    question: "A empresa possui uma Política de Privacidade visível em seu site ou aplicativo para os usuários finais?",
    options: [
      {
        text: "Sim, atualizada, em linguagem clara e em conformidade com a LGPD",
        score: 100,
        risk: "low",
        feedback: "Excelente! A transparência é um dos pilares essenciais da LGPD.",
        taskIds: []
      },
      {
        text: "Temos uma política antiga, que foi copiada de outra empresa ou anterior à LGPD",
        score: 40,
        risk: "medium",
        feedback: "Políticas copiadas ou desatualizadas frequentemente referenciam leis estrangeiras (como GDPR) ou deixam de mapear as reais práticas da empresa.",
        taskIds: ["task_privacy_policy_generate"]
      },
      {
        text: "Não temos nenhuma Política de Privacidade publicada",
        score: 0,
        risk: "high",
        feedback: "Ausência total de transparência. Uma violação direta ao direito de informação do titular (Artigo 9º da LGPD).",
        taskIds: ["task_privacy_policy_generate"]
      }
    ]
  }
];

export const DEFAULT_TASKS = {
  // Perfil / Geral
  task_app_small_provider: {
    id: "task_app_small_provider",
    title: "Aproveitar Regras Simplificadas (Res. ANPD nº 2/2022)",
    description: "Sua empresa é ME/EPP. Você pode adotar um registro simplificado de operações de tratamento, prazos em dobro para requisições e dispensa de indicação de DPO formal (desde que mantenha canal de contato com os titulares). Documente essa decisão com base na Resolução CD/ANPD nº 2/2022.",
    category: "profile",
    priority: "low"
  },
  task_sensitive_data_security: {
    id: "task_sensitive_data_security",
    title: "Adotar Criptografia e Controle de Acesso para Dados Sensíveis",
    description: "Dados sensíveis exigem proteção extra. Restrinja o acesso em pastas do servidor ou banco de dados apenas aos colaboradores que precisam estritamente deles para trabalhar. Ative criptografia em repouso e em trânsito sempre que possível.",
    category: "security",
    priority: "high"
  },

  // Bases Legais
  task_data_mapping_project: {
    id: "task_data_mapping_project",
    title: "Iniciar Projeto de Mapeamento de Dados (Inventário)",
    description: "Utilize a aba 'Inventário de Dados' deste aplicativo para cadastrar todas as operações de tratamento de dados que a empresa realiza (ex: contratação de funcionários, captação de leads, faturamento de clientes) apontando as finalidades e bases legais.",
    category: "legal_basis",
    priority: "high"
  },
  task_legal_bases_audit: {
    id: "task_legal_bases_audit",
    title: "Auditoria de Legalidade no Tratamento de Dados",
    description: "Analise todos os dados pessoais coletados atualmente e descarte aqueles que não possuem finalidade clara ou cuja coleta não possa ser enquadrada em uma das 10 bases legais da LGPD.",
    category: "legal_basis",
    priority: "high"
  },
  task_consent_opt_in_fix: {
    id: "task_consent_opt_in_fix",
    title: "Substituir Caixas de Seleção Pré-Marcadas por Opt-in Ativo",
    description: "Nos formulários do site, landing pages ou contratos, certifique-se de que caixas de seleção ('checkboxes') para aceitar envio de e-mails de marketing ou compartilhamento de dados com terceiros comecem desmarcadas, exigindo a ação ativa do usuário.",
    category: "legal_basis",
    priority: "medium"
  },
  task_consent_form_update: {
    id: "task_consent_form_update",
    title: "Criar ou Atualizar Termos de Consentimento",
    description: "Quando o consentimento for a única base legal cabível, utilize a aba 'Gerador de Documentos' para criar um termo de consentimento específico e transparente, registrando a data e forma de aceite do titular.",
    category: "legal_basis",
    priority: "medium"
  },
  task_consent_audit: {
    id: "task_consent_audit",
    title: "Auditar Bases Legais Alternativas ao Consentimento",
    description: "Evite usar o consentimento para tudo. Se a coleta é exigida por lei (ex: dados fiscais) ou necessária para entregar o produto (execução de contrato), a base legal correta NÃO é o consentimento. Revise para evitar o risco de o cliente revogar o consentimento e inviabilizar a operação.",
    category: "legal_basis",
    priority: "medium"
  },

  // Direitos
  task_create_dpo_channel: {
    id: "task_create_dpo_channel",
    title: "Divulgar Canal de Atendimento ao Titular",
    description: "Crie uma caixa de e-mail (ex: dpo@suaempresa.com.br ou privacidade@suaempresa.com.br) ou disponibilize um formulário dedicado em seu site para recebimento de solicitações de direitos. Divulgue essa informação no rodapé do site e na política de privacidade.",
    category: "rights",
    priority: "high"
  },
  task_titulares_workflow: {
    id: "task_titulares_workflow",
    title: "Fluxo Interno de Resposta aos Titulares",
    description: "Defina quem receberá as solicitações de direitos e como as informações serão coletadas internamente. Crie um procedimento que garanta respostas simples em até 15 dias (conforme art. 19 da LGPD) e a exclusão definitiva quando solicitada legalmente.",
    category: "rights",
    priority: "medium"
  },

  // Segurança
  task_security_policy_write: {
    id: "task_security_policy_write",
    title: "Elaborar a Política de Segurança da Informação (PSI)",
    description: "Redija um documento interno de PSI, estabelecendo regras sobre força de senhas, uso de dispositivos pessoais no trabalho (BYOD), bloqueio de tela automático, proibição de compartilhamento de contas e uso correto dos recursos tecnológicos corporativos.",
    category: "security",
    priority: "medium"
  },
  task_backup_schedule: {
    id: "task_backup_schedule",
    title: "Implementar Rotina de Backup Automatizado e Testado",
    description: "Garanta que os dados críticos da empresa e dos clientes sejam copiados diariamente de forma segura (preferencialmente na nuvem com criptografia). Realize testes periódicos de restauração de backup para garantir sua eficácia.",
    category: "security",
    priority: "high"
  },
  task_restrict_access: {
    id: "task_restrict_access",
    title: "Restringir Contas de Administrador e Compartilhamento de Senhas",
    description: "Crie contas individuais com logins exclusivos para cada funcionário. Remova permissões administrativas locais de computadores de uso diário. Implemente um gerenciador de senhas se o compartilhamento de credenciais de sistemas for estritamente necessário.",
    category: "security",
    priority: "high"
  },
  task_incident_plan_write: {
    id: "task_incident_plan_write",
    title: "Criar Plano de Resposta a Incidentes de Vazamento",
    description: "Estruture um plano contendo: 1. Como detectar incidentes; 2. Como conter o vazamento; 3. Quem acionar internamente; 4. Modelos de comunicação para relatar o vazamento à ANPD e aos titulares impactados em até 48-72h se houver risco relevante.",
    category: "security",
    priority: "high"
  },
  task_incident_team_setup: {
    id: "task_incident_team_setup",
    title: "Simular Incidente de Segurança com a Equipe",
    description: "Faça uma simulação interna simulando um ransomware ou vazamento de banco de dados. Teste se a equipe sabe o canal de escalada rápida de problemas e a velocidade de resposta.",
    category: "security",
    priority: "low"
  },

  // Governança
  task_dpo_appointment: {
    id: "task_dpo_appointment",
    title: "Nomear Oficialmente o Encarregado pelo Tratamento de Dados (DPO)",
    description: "Escolha um profissional capacitado interno ou contrate um prestador de serviços DPO as a Service. Use a aba 'Gerador de Documentos' para gerar a ata de nomeação, publique o nome do DPO no site oficial e defina as responsabilidades dele.",
    category: "governance",
    priority: "medium"
  },
  task_staff_training: {
    id: "task_staff_training",
    title: "Realizar Treinamento em LGPD para os Funcionários",
    description: "Mais de 80% dos vazamentos ocorrem por engenharia social ou falha humana. Ministre um treinamento básico a todos os colaboradores com acesso a dados pessoais sobre boas práticas, phishing, compartilhamento seguro de arquivos e direitos dos titulares.",
    category: "governance",
    priority: "medium"
  },
  task_ripd_policy: {
    id: "task_ripd_policy",
    title: "Instituir Processo para RIPD / DPIA",
    description: "Crie uma diretriz interna para que novos projetos ou softwares que tratem dados pessoais passem por uma análise de impacto prévia à proteção de dados (RIPD).",
    category: "governance",
    priority: "medium"
  },
  task_ripd_generate: {
    id: "task_ripd_generate",
    title: "Emitir Relatório de Impacto à Proteção de Dados (RIPD)",
    description: "Como a empresa trata dados sensíveis como core business, elabore um RIPD identificando os riscos do tratamento, medidas de mitigação e salvaguardas adotadas. A ANPD pode exigir este relatório a qualquer momento.",
    category: "governance",
    priority: "high"
  },
  task_contract_addendum_review: {
    id: "task_contract_addendum_review",
    title: "Revisar Contratos com Cláusulas Aditivas de LGPD",
    description: "Elabore um aditivo contratual padrão de proteção de dados (Data Processing Agreement - DPA) e envie para todos os fornecedores críticos que processam dados pessoais em seu nome (operadores), exigindo o mesmo nível de segurança.",
    category: "governance",
    priority: "high"
  },
  task_vendor_dpa_template: {
    id: "task_vendor_dpa_template",
    title: "Estabelecer Acordo de Tratamento de Dados com Parceiros",
    description: "Defina claramente as obrigações dos operadores terceirizados: dever de reportar incidentes em até 24 horas, cooperação em direitos de titulares, e possibilidade de auditoria nas práticas de privacidade deles.",
    category: "governance",
    priority: "medium"
  },
  task_privacy_policy_generate: {
    id: "task_privacy_policy_generate",
    title: "Publicar Nova Política de Privacidade no Site",
    description: "Utilize a aba 'Gerador de Documentos' deste aplicativo para preencher os dados da empresa e gerar uma Política de Privacidade personalizada. Publique o link no rodapé de todas as páginas públicas do seu site.",
    category: "governance",
    priority: "high"
  }
};

export const DOCUMENT_TEMPLATES = {
  privacy_policy: {
    title: "Política de Privacidade e Termos de Uso",
    description: "Gera uma Política de Privacidade padrão baseada na LGPD para publicação no site da empresa.",
    fields: [
      { id: "pp_company_name", label: "Nome da Empresa / Razão Social", type: "text", placeholder: "Minha Empresa LTDA" },
      { id: "pp_company_cnpj", label: "CNPJ", type: "text", placeholder: "00.000.000/0001-00" },
      { id: "pp_dpo_name", label: "Nome do DPO / Encarregado de Dados", type: "text", placeholder: "João Silva" },
      { id: "pp_dpo_email", label: "E-mail de Contato do DPO", type: "email", placeholder: "privacidade@empresa.com" },
      { id: "pp_data_collected", label: "Dados Pessoais Coletados (Separar por vírgula)", type: "textarea", placeholder: "Nome, e-mail, telefone, CPF, endereço IP, cookies de navegação" },
      { id: "pp_purpose", label: "Finalidades Principais (Separar por vírgula)", type: "textarea", placeholder: "Prestar os serviços contratados, enviar newsletters de marketing, emitir notas fiscais, responder a dúvidas do suporte" }
    ],
    generate: (f) => `# POLÍTICA DE PRIVACIDADE E PROTEÇÃO DE DADOS PESSOAIS
**${f.pp_company_name || "[Nome da Empresa]"}**

Esta Política de Privacidade descreve como a **${f.pp_company_name || "[Nome da Empresa]"}**, pessoa jurídica de direito privado inscrita no CNPJ sob o nº **${f.pp_company_cnpj || "[CNPJ]"}**, coleta, armazena, utiliza e protege os dados pessoais de seus clientes, usuários e visitantes, em conformidade com a Lei Geral de Proteção de Dados Pessoais (LGPD - Lei nº 13.709/2018).

---

### 1. DADOS PESSOAIS COLETADOS
Nós podemos coletar e tratar os seguintes dados pessoais fornecidos por você ou coletados automaticamente:
* **Dados fornecidos diretamente:** ${f.pp_data_collected || "Nome, e-mail, telefone e informações de cadastro."}
* **Dados de navegação:** Endereço IP, tipo de navegador, páginas visitadas e cookies necessários para o funcionamento e melhoria do nosso website.

### 2. FINALIDADES DO TRATAMENTO DE DADOS
Tratamos seus dados pessoais estritamente para as seguintes finalidades:
* ${f.pp_purpose ? f.pp_purpose.split(',').map(s => s.trim()).join('\n* ') : "Executar e gerenciar os serviços oferecidos e contratados pelo cliente."}
* Cumprir obrigações legais, regulatórias ou fiscais aplicáveis.
* Responder a dúvidas, solicitações e reclamações de suporte técnico ou comercial.
* Enviar comunicações informativas ou promocionais (quando expressamente autorizado pelo titular ou baseado em legítimo interesse).

### 3. COMPARTILHAMENTO DE DADOS
Seus dados pessoais somente serão compartilhados com terceiros nas seguintes hipóteses:
1. Com provedores de tecnologia e hospedagem estritamente necessários para manter nossos serviços funcionando.
2. Com parceiros de logística ou contabilidade envolvidos diretamente na execução de contratos.
3. Para cumprimento de ordens judiciais ou requisições de autoridades administrativas competentes (incluindo a ANPD).

### 4. DIREITOS DOS TITULARES DE DADOS
Você, como titular de dados pessoais, tem o direito de solicitar a qualquer momento à **${f.pp_company_name || "[Nome da Empresa]"}**:
* A confirmação da existência de tratamento e o acesso facilitado aos seus dados.
* A correção de dados incompletos, inexatos ou desatualizados.
* A anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade.
* A portabilidade dos dados a outro fornecedor de serviço.
* A eliminação dos dados tratados com base em seu consentimento (exceto quando o armazenamento for exigido por lei).
* A revogação do consentimento concedido anteriormente.

### 5. ENCARREGADO DE PROTEÇÃO DE DADOS (DPO)
Para exercer seus direitos ou tirar quaisquer dúvidas relativas a esta política, você pode entrar em contato diretamente com o nosso Encarregado pelo Tratamento de Dados Pessoais (DPO):
* **Nome:** ${f.pp_dpo_name || "[Nome do DPO]"}
* **E-mail de Contato:** ${f.pp_dpo_email || "[E-mail do DPO]"}

### 6. SEGURANÇA DOS DADOS
Adotamos medidas técnicas, administrativas e organizacionais aptas a proteger os dados pessoais contra acessos não autorizados, perda, destruição, alteração ou qualquer forma de tratamento inadequado ou ilícito.

### 7. ALTERAÇÕES NESTA POLÍTICA
Esta política poderá ser atualizada periodicamente. Recomendamos a consulta regular desta página para acompanhar eventuais modificações.

*Última atualização: ${new Date().toLocaleDateString('pt-BR')}*`
  },

  consent_form: {
    title: "Termo de Consentimento para Tratamento de Dados",
    description: "Gera um termo padrão de obtenção de consentimento específico para uma finalidade de tratamento de dados.",
    fields: [
      { id: "cf_company_name", label: "Nome da Empresa", type: "text", placeholder: "Minha Empresa LTDA" },
      { id: "cf_data_subject", label: "Categoria do Titular", type: "text", placeholder: "Cliente / Colaborador / Candidato" },
      { id: "cf_specific_data", label: "Dados Específicos que requerem Consentimento", type: "textarea", placeholder: "Fotografia para crachá corporativo, dados de saúde para programa de benefícios, geolocalização em tempo real" },
      { id: "cf_specific_purpose", label: "Finalidade Específica do Consentimento", type: "textarea", placeholder: "Inclusão no programa voluntário de saúde complementar da empresa, emissão de credenciais internas de acesso" },
      { id: "cf_retention", label: "Prazo de Retenção/Armazenamento", type: "text", placeholder: "Enquanto durar o vínculo contratual ou até a revogação do termo pelo titular" }
    ],
    generate: (f) => `# TERMO DE CONSENTIMENTO PARA TRATAMENTO DE DADOS PESSOAIS

Por meio deste termo, eu, na qualidade de **${f.cf_data_subject || "[Categoria do Titular]"}**, autorizo livremente que a empresa **${f.cf_company_name || "[Nome da Empresa]"}** realize o tratamento de meus dados pessoais descritos abaixo, para a finalidade específica e por tempo determinado, conforme os ditames da Lei Geral de Proteção de Dados (Lei nº 13.709/2018).

---

### 1. DADOS PESSOAIS SUJEITOS A TRATAMENTO
Este consentimento abrange, de forma exclusiva e restrita, a coleta e o processamento de:
> **${f.cf_specific_data || "[Dados Específicos]"}**

### 2. FINALIDADE DO TRATAMENTO
A **${f.cf_company_name || "[Nome da Empresa]"}** poderá utilizar os dados pessoais mencionados acima estritamente para a seguinte finalidade:
> **${f.cf_specific_purpose || "[Finalidade Específica]"}**

### 3. COMPARTILHAMENTO DE DADOS
A empresa está proibida de compartilhar os dados pessoais descritos neste termo com quaisquer terceiros alheios ao cumprimento da finalidade descrita na Cláusula 2, exceto quando exigido por lei ou decisão judicial.

### 4. PRAZO E FORMA DE ARMAZENAMENTO
Os dados pessoais serão conservados de forma segura e protegida por:
> **${f.cf_retention || "[Prazo de Retenção]"}**

Após este período ou após a solicitação de revogação por parte do titular, os dados serão eliminados ou anonimizados em definitivo, nos termos da lei.

### 5. REVOGAÇÃO E DIREITOS DO TITULAR
O titular declara estar ciente de que poderá revogar este consentimento a qualquer momento, de forma gratuita e facilitada, mediante simples solicitação enviada aos canais de atendimento da empresa. A revogação do consentimento não afeta a legalidade dos tratamentos realizados antes do pedido de retirada.

Ao assinar ou manifestar consentimento digital, o Titular confirma ter lido e compreendido os termos deste documento e expressa sua concordância com o tratamento de dados pessoais aqui estipulado.

*Cidade/UF:* ________________________, _____ de ___________________ de ________.

_______________________________________________
**Assinatura do Titular dos Dados**`
  },

  dpo_appointment: {
    title: "Termo de Nomeação de DPO (Encarregado)",
    description: "Gera a ata ou termo administrativo formal de nomeação do Encarregado pelo Tratamento de Dados Pessoais.",
    fields: [
      { id: "dpo_company_name", label: "Nome da Empresa", type: "text", placeholder: "Minha Empresa LTDA" },
      { id: "dpo_company_cnpj", label: "CNPJ da Empresa", type: "text", placeholder: "00.000.000/0001-00" },
      { id: "dpo_person_name", label: "Nome do Encarregado (DPO)", type: "text", placeholder: "Roberto Souza" },
      { id: "dpo_person_cpf", label: "CPF/CNPJ do Encarregado", type: "text", placeholder: "000.000.000-00" },
      { id: "dpo_person_email", label: "E-mail de Contato", type: "email", placeholder: "dpo@empresa.com" },
      { id: "dpo_date", label: "Data de Início da Nomeação", type: "date", placeholder: "" }
    ],
    generate: (f) => `# TERMO DE NOMEAÇÃO DO ENCARREGADO PELO TRATAMENTO DE DADOS PESSOAIS (DPO)

Pelo presente instrumento administrativo, a **${f.dpo_company_name || "[Nome da Empresa]"}**, inscrita no CNPJ/MF sob o nº **${f.dpo_company_cnpj || "[CNPJ]"}**, neste ato representada por sua diretoria/administração, resolve formalizar a nomeação do profissional abaixo indicado para atuar na função de **Encarregado pelo Tratamento de Dados Pessoais (Data Protection Officer - DPO)**, nos termos do artigo 41 da Lei nº 13.709/2018 (Lei Geral de Proteção de Dados - LGPD).

---

### 1. QUALIFICAÇÃO DO ENCARREGADO (DPO)
* **Nome completo / Razão Social:** ${f.dpo_person_name || "[Nome do DPO]"}
* **CPF / CNPJ:** ${f.dpo_person_cpf || "[CPF/CNPJ do DPO]"}
* **E-mail corporativo para contato:** ${f.dpo_person_email || "[E-mail do DPO]"}

### 2. ATRIBUIÇÕES E ATIVIDADES
O Encarregado de Dados atuará como canal de comunicação entre o controlador (empresa), os titulares dos dados pessoais e a Autoridade Nacional de Proteção de Dados (ANPD), competindo-lhe:
1. Receber reclamações e comunicações dos titulares de dados, prestar esclarecimentos e adotar providências internas.
2. Receber comunicações da Autoridade Nacional de Proteção de Dados (ANPD) e adotar as providências decorrentes.
3. Orientar os funcionários e os contratados da entidade a respeito das práticas a serem tomadas em relação à proteção de dados pessoais.
4. Executar as demais atribuições determinadas pela administração da empresa ou estabelecidas em normas complementares da ANPD.

### 3. AUTONOMIA E RECURSOS
A **${f.dpo_company_name || "[Nome da Empresa]"}** compromete-se a fornecer os recursos e informações necessários ao desempenho das funções do Encarregado, garantindo-lhe a devida independência técnica e a confidencialidade na condução de suas avaliações internas.

### 4. PUBLICIDADE
Em atendimento ao artigo 41, § 1º da LGPD, a identidade e as informações de contato do Encarregado ora nomeado deverão ser divulgadas publicamente, de forma clara e objetiva, preferencialmente no sítio eletrônico oficial da empresa.

Este termo entra em vigor na data de sua assinatura por ambas as partes.

*Data de vigência:* ${f.dpo_date ? new Date(f.dpo_date + 'T00:00:00').toLocaleDateString('pt-BR') : new Date().toLocaleDateString('pt-BR')}

_______________________________________________
**Representante Legal da Empresa**

_______________________________________________
**Encarregado pelo Tratamento de Dados Pessoais (DPO)**`
  },

  ripd_simplified: {
    title: "Relatório de Impacto Simplificado (RIPD)",
    description: "Gera uma estrutura básica de Relatório de Impacto à Proteção de Dados (DPIA) simplificado.",
    fields: [
      { id: "ripd_company_name", label: "Nome da Empresa", type: "text", placeholder: "Minha Empresa LTDA" },
      { id: "ripd_process_name", label: "Nome do Processo de Tratamento", type: "text", placeholder: "Monitoramento por Câmeras ou Triagem de Candidatos de Emprego" },
      { id: "ripd_data_types", label: "Dados Pessoais Analisados", type: "textarea", placeholder: "Imagens faciais, gravações de vídeo, dados de saúde de exames admissionais, histórico de empregos anteriores" },
      { id: "ripd_risks", label: "Riscos Identificados (Separar por vírgula)", type: "textarea", placeholder: "Acesso não autorizado de funcionários ao sistema de câmeras, vazamento de prontuário médico, descarte inadequado de currículos físicos" },
      { id: "ripd_mitigations", label: "Medidas de Mitigação (Separar por vírgula)", type: "textarea", placeholder: "Criação de logs de acesso às câmeras, criptografia de arquivos do RH, trituração física obrigatória de currículos descartados" }
    ],
    generate: (f) => `# RELATÓRIO DE IMPACTO À PROTEÇÃO DE DADOS PESSOAIS (RIPD) - SIMPLIFICADO

Este documento formaliza a análise de riscos e impacto à proteção de dados pessoais realizada pela empresa **${f.ripd_company_name || "[Nome da Empresa]"}**, em relação à operação de tratamento específica descrita abaixo, buscando evidenciar as medidas adotadas para salvaguardar os direitos dos titulares e mitigar incidentes de segurança.

---

### 1. DESCRIÇÃO DA OPERAÇÃO DE TRATAMENTO
* **Nome do Processo:** ${f.ripd_process_name || "[Nome do Processo]"}
* **Agente de Tratamento:** **${f.ripd_company_name || "[Nome da Empresa]"}** (na qualidade de Controladora)
* **Tipos de Dados Pessoais Coletados:**
  > ${f.ripd_data_types || "[Tipos de dados coletados]"}

### 2. ANÁLISE DE NECESSIDADE E PROPORCIONALIDADE
A empresa declara que esta operação é restrita ao mínimo necessário para atingir sua finalidade legítima, não havendo alternativas viáveis e menos invasivas para alcançar os objetivos comerciais e operacionais pretendidos.

### 3. RISCOS IDENTIFICADOS AOS TITULARES
Foram mapeados os seguintes riscos potenciais que poderiam afetar as liberdades civis ou os direitos dos titulares de dados nesta operação:
* ${f.ripd_risks ? f.ripd_risks.split(',').map(s => s.trim()).join('\n* ') : "Acesso indevido por terceiros ou uso em finalidades não autorizadas."}

### 4. MEDIDAS DE MITIGAÇÃO E SALVAGUARDAS ADOTADAS
Para neutralizar ou minimizar os riscos identificados na Cláusula anterior, as seguintes ações e controles técnicos e organizacionais foram estabelecidos:
* ${f.ripd_mitigations ? f.ripd_mitigations.split(',').map(s => s.trim()).join('\n* ') : "Implementação de controles de acesso baseados em perfil, criptografia de dados e treinamento da equipe."}

### 5. CONCLUSÃO DO ENCARREGADO (DPO)
Considerando os riscos remanescentes após a implementação das medidas de controle descritas na Cláusula 4, conclui-se que a atividade de tratamento de dados pessoais apresenta um nível de risco aceitável e proporcional, estando em conformidade com as diretrizes da LGPD.

*Emitido por:* Comitê de Privacidade e DPO
*Data de Emissão:* ${new Date().toLocaleDateString('pt-BR')}`
  }
};

export const EDUCATIONAL_INFO = {
  principles: [
    { name: "Finalidade", desc: "Realização do tratamento para propósitos legítimos, específicos, explícitos e informados ao titular, sem possibilidade de tratamento posterior de forma incompatível com essas finalidades." },
    { name: "Adequação", desc: "Compatibilidade do tratamento com as finalidades informadas ao titular, de acordo com o contexto do tratamento." },
    { name: "Necessidade", desc: "Limitação do tratamento ao mínimo necessário para a realização de suas finalidades, com abrangência dos dados pertinentes, proporcionais e não excessivos em relação às finalidades do tratamento de dados." },
    { name: "Livre Acesso", desc: "Garantia, aos titulares, de consulta facilitada e gratuita sobre a forma e a duração do tratamento, bem como sobre a integralidade de seus dados pessoais." },
    { name: "Qualidade dos Dados", desc: "Garantia, aos titulares, de exatidão, clareza, relevância e atualização dos dados, de acordo com a necessidade e para o cumprimento da finalidade de seu tratamento." },
    { name: "Transparência", desc: "Garantia, aos titulares, de informações claras, precisas e facilmente acessíveis sobre a realização do tratamento e os respectivos agentes de tratamento, observados os segredos comercial e industrial." },
    { name: "Segurança", desc: "Utilização de medidas técnicas e administrativas aptas a proteger os dados pessoais de acessos não autorizados e de situações acidentais ou ilícitas de destruição, perda, alteração, comunicação ou difusão." },
    { name: "Prevenção", desc: "Adoção de medidas para prevenir a ocorrência de danos em virtude do tratamento de dados pessoais." },
    { name: "Não Discriminação", desc: "Impossibilidade de realização do tratamento para fins discriminatórios ilícitos ou abusivos." },
    { name: "Responsabilização", desc: "Demonstração, pelo agente, da adoção de medidas eficazes e capazes de comprovar a observância e o cumprimento das normas de proteção de dados pessoais e, inclusive, da eficácia dessas medidas." }
  ],
  legalBases: [
    { name: "Consentimento", desc: "Manifestação livre, informada e inequívoca pela qual o titular concorda com o tratamento de seus dados pessoais para uma finalidade determinada." },
    { name: "Cumprimento de obrigação legal ou regulatória", desc: "Necessário para que a empresa atenda a alguma lei ou exigência de órgão público/regulador (ex: envio de dados trabalhistas ao eSocial)." },
    { name: "Execução de Políticas Públicas", desc: "Tratamento efetuado pela administração pública para execução de políticas públicas previstas em leis ou regulamentos." },
    { name: "Realização de estudos por órgão de pesquisa", desc: "Garantida, sempre que possível, a anonimização dos dados pessoais." },
    { name: "Execução de contrato", desc: "Quando o tratamento é indispensável para cumprir um contrato no qual o titular seja parte, ou em procedimentos preliminares (ex: dados de cartão para cobrança, dados de endereço para entrega)." },
    { name: "Exercício regular de direitos", desc: "Uso de dados em processos judiciais, administrativos ou arbitrais (ex: guardar comprovantes para se defender na justiça)." },
    { name: "Proteção da vida ou da incolumidade física", desc: "Aplicado quando a vida ou integridade física do titular ou de terceiro está em perigo imediato (ex: ficha médica em atendimento de emergência)." },
    { name: "Tutela da saúde", desc: "Procedimento realizado exclusivamente por profissionais de saúde, serviços de saúde ou autoridade sanitária." },
    { name: "Legítimo Interesse", desc: "Para atender a interesses legítimos da empresa ou de terceiros, exceto quando prevalecerem os direitos fundamentais do titular. Exige um teste de proporcionalidade (LIA)." },
    { name: "Proteção do crédito", desc: "Tratamento para análise e garantia de risco de inadimplência (ex: consulta ao Serasa/SPC)." }
  ]
};
