# GuiaLGPD - Sistema de Governança e Adequação à LGPD

Um aplicativo web interativo de página única (SPA) responsivo, moderno e completo, desenvolvido em HTML5, CSS3 avançado (design premium com dark mode, glassmorphism e animações suaves) e JavaScript Vanilla. 

O aplicativo foi projetado para auxiliar empresas de qualquer porte ou setor a iniciarem, mapearem e gerenciarem sua adequação à Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018).

---

## 🚀 Funcionalidades Principais

1. **Gestão de Múltiplas Empresas (Multi-tenant Local)**
   - Perfeito para consultores de privacidade ou encarregados de dados (DPOs).
   - Cadastre, edite, exclua e alterne entre diferentes CNPJs de forma 100% isolada e segura.
   - Todos os dados ficam salvos localmente em seu próprio navegador (`localStorage`), sem tráfego de dados pessoais para servidores externos.

2. **Painel Geral (Dashboard)**
   - Placar de maturidade dinâmica atualizado em tempo real com base no diagnóstico e tarefas concluídas.
   - Resumo do total de fluxos de dados mapeados e pendências de conformidade.
   - Listagem automática de alertas de risco ativos de acordo com o diagnóstico.

3. **Diagnóstico Interativo de Maturidade**
   - Questionário categorizado por tópicos (Perfil, Bases Legais, Direitos dos Titulares, Segurança da Informação, Governança & DPO).
   - Feedback e explicações técnicas instantâneas ao responder.
   - Geração automática e dinâmica de um plano de tarefas prioritárias ao concluir o diagnóstico.

4. **Plano de Ação (Roadmap)**
   - Checklist interativo de tarefas necessárias para a conformidade regulatória.
   - Organização de tarefas em categorias e níveis de prioridade (Alta, Média, Baixa).
   - Opção de adicionar tarefas personalizadas para cenários específicos do seu negócio.

5. **Mapeamento de Processos (Inventário de Dados / RoPA)**
   - Cadastro detalhado de todas as operações de tratamento de dados da empresa (ex: captação de leads, faturamento de clientes, controle de RH).
   - Definição exata das categorias de titulares, finalidades, prazos de retenção, compartilhamento e a base legal apropriada.
   - Função de **Exportação do Inventário para CSV** (para abertura direta em Excel).

6. **Gerador Automático de Documentos**
   - Criação rápida de quatro documentos indispensáveis:
     - **Política de Privacidade** para o site da empresa.
     - **Termo de Consentimento** específico para operações pontuais.
     - **Termo de Nomeação de DPO** (oficial de proteção de dados).
     - **Relatório de Impacto Simplificado (RIPD)**.
   - Preenchimento dinâmico de placeholders à medida que você edita o formulário.
   - Botões para copiar o texto ou baixar o arquivo em formatos **Markdown (.md)** ou **HTML (.html)**.

7. **Guia Educativo**
   - Central didática explicando detalhadamente as 10 Bases Legais (Art. 7º) e os 10 Princípios (Art. 6º) da LGPD em linguagem clara e acessível.

8. **Exportação/Importação de Backup**
   - Permite baixar um backup completo (`.json`) de todas as empresas e configurações salvas no aplicativo.
   - Permite restaurar o banco de dados a qualquer momento em outro navegador ou máquina.

---

## 🛠️ Como Executar e Testar o App

### Requisitos
Qualquer navegador moderno (Chrome, Edge, Firefox, Safari). O aplicativo é 100% client-side e não exige nenhuma compilação ou instalação de pacotes complexa.

### Passo a Passo

1. **Abra o arquivo principal**
   Basta dar um duplo clique no arquivo `index.html` ou abri-lo diretamente no seu navegador.
   
2. **Utilize um Servidor Local Simples (Opcional - Recomendado)**
   Se preferir executar como uma aplicação web tradicional, você pode abrir um terminal na pasta do projeto e executar um dos comandos abaixo:
   
   - **Com Python 3:**
     ```bash
     python -m http.server 8000
     ```
     Depois, acesse no navegador: `http://localhost:8000`

   - **Com NodeJS (instalado globalmente):**
     ```bash
     npx serve
     ```
     Depois, acesse o endereço fornecido no terminal (normalmente `http://localhost:3000`).

---

## 📂 Estrutura de Arquivos

* `index.html` - Estrutura HTML5 semântica e abas do SPA.
* `styles.css` - Estilos de design system, temas (escuro premium), grid, glassmorphism e responsividade.
* `data.js` - Banco de dados de perguntas, tarefas padrão, templates de documentos e textos do guia didático.
* `app.js` - Lógica de controle, roteamento de abas, gerenciamento de estado (localStorage) e utilitários.
* `README.md` - Este guia de documentação.

---

*Desenvolvido em conformidade com as diretrizes e resoluções vigentes da ANPD (Autoridade Nacional de Proteção de Dados).*
