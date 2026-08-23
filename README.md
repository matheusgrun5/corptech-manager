# CorpTech Manager — Portfolio Gestão em TI

Esse é meu projeto mais completo até agora — um ambiente corporativo simulado de TI, desenvolvido para demonstrar na prática os conceitos de Gestão de Serviços de TI e ITIL.

Sou estudante de Gestão em TI e esse projeto nasceu da vontade de simular o dia a dia de um analista de suporte em uma empresa real — com infraestrutura, usuários, chamados automáticos e rastreabilidade de atendimentos.

## Acesse o Projeto

[Clique aqui para acessar](https://matheusgrun5.github.io/corptech-manager/)

## Credenciais de Acesso

O sistema possui controle de login. Use uma das credenciais abaixo para acessar:

- Usuário: `carlos.eduardo` — Senha: `ti@2024` — Analista N1
- Usuário: `fernanda.lima` — Senha: `gest@2024` — Gestora de TI
- Usuário: `ricardo.souza` — Senha: `sup@2024` — Suporte N1

## O que foi usado

- HTML5 — estrutura do sistema
- CSS3 — visual enterprise moderno com suporte a tema claro e escuro
- JavaScript — lógica completa do sistema
- localStorage e sessionStorage — persistência de dados e controle de sessão
- jsPDF — exportação de relatórios em PDF
- SheetJS — exportação de planilhas Excel

## Módulos do Sistema

Dashboard — visão geral da empresa com métricas em tempo real, status dos servidores, alertas de segurança, últimos chamados e gráfico de chamados por prioridade.

Funcionários — lista completa dos colaboradores com cargo, departamento, e-mail, ramal e PC vinculado. Inclui busca em tempo real.

Inventário — catálogo de PCs e servidores com especificações técnicas, barras de progresso de CPU e disco, filtro por departamento e busca por hostname ou usuário.

Infraestrutura — monitoramento de dispositivos de rede com métricas de disponibilidade e média de CPU dos servidores.

Segurança — painel de eventos de segurança com classificação por severidade — crítica, alta e média.

Chamados — central de chamados gerados automaticamente pelo sistema com base no estado da infraestrutura. Inclui filtros por status, prioridade e data, além de atualização automática a cada 2 minutos.

Histórico — registro completo de chamados resolvidos com rastreabilidade de quem atendeu e quando. Suporta exportação em PDF e Excel.

## Funcionalidades

- Login com controle de sessão e logout com confirmação
- Tema claro e escuro com preferência salva
- Chamados gerados automaticamente com base na infraestrutura
- Rastreabilidade — cada chamado registra o analista responsável
- Filtros por status, prioridade e data de criação
- Exportação de histórico em PDF e Excel
- Navegação com seção ativa salva ao recarregar
- Efeito hover nos cards para identificação visual

## Conexão com ITIL

Este projeto conecta diretamente com os processos do framework ITIL:

- Gestão de Incidentes — chamados automáticos gerados por falhas na infraestrutura
- Gestão de Requisições — controle de chamados e status de atendimento
- Gestão de SLA — priorização por criticidade
- Gestão de Ativos — inventário de PCs e servidores
- Gestão de Disponibilidade — monitoramento em tempo real da infraestrutura

## Sobre mim

Estou em transição para a área de TI, com foco em Gestão, Infraestrutura e boas práticas como ITIL. Esse projeto representa o estágio mais avançado da minha jornada prática até agora.

Matheus — Estudante de Gestão em TI
[LinkedIn](https://www.linkedin.com/in/matheus-rafael-grun) | [GitHub](https://github.com/matheusgrun5)