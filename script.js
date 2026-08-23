document.addEventListener("DOMContentLoaded", function () {

  // ─── VERIFICAR SESSÃO ───
  const sessao = JSON.parse(sessionStorage.getItem("corptech-sessao"));
  if (!sessao) {
    window.location.href = "login.html";
  } else {
    document.getElementById("usuario-nome").textContent  = sessao.nome;
    document.getElementById("usuario-cargo").textContent = sessao.cargo;
  }

    // ─── TEMA ───
  const temaSalvo = localStorage.getItem("corptech-tema");
  if (temaSalvo === "dark") {
    document.body.classList.add("dark");
    document.getElementById("tema-icone").textContent = "◑";
    document.getElementById("tema-texto").textContent = "Tema Claro";
  }

  document.getElementById("btn-tema").addEventListener("click", function () {
    const isDark = document.body.classList.toggle("dark");
    document.getElementById("tema-icone").textContent = isDark ? "◑" : "◐";
    document.getElementById("tema-texto").textContent = isDark ? "Tema Claro" : "Tema Escuro";
    localStorage.setItem("corptech-tema", isDark ? "dark" : "light");
  });

  // ─── LOGOUT ───
  document.getElementById("btn-logout").addEventListener("click", function () {
    document.getElementById("modal-logout").classList.remove("oculto");
  });

  document.getElementById("modal-logout-cancelar").addEventListener("click", function () {
    document.getElementById("modal-logout").classList.add("oculto");
  });

  document.getElementById("modal-logout-confirmar").addEventListener("click", function () {
    sessionStorage.removeItem("corptech-sessao");
    window.location.href = "login.html";
  });

  // ─── RELÓGIO ───
  function atualizarRelogio() {
    document.getElementById("hora").textContent =
      new Date().toLocaleTimeString("pt-BR");
  }

  // ─── MENU LATERAL ───
  const secoes = ["dashboard", "funcionarios", "inventario", "infraestrutura", "seguranca", "chamados", "historico"];
  const tituloSecao = {
    dashboard:      "Dashboard",
    funcionarios:   "Funcionários",
    inventario:     "Inventário",
    infraestrutura: "Infraestrutura",
    seguranca:      "Segurança",
    chamados:       "Chamados",
    historico:      "Histórico",
  };

  function mostrarSecao(secao) {
    secoes.forEach(s => {
      document.getElementById(`secao-${s}`).classList.add("oculto");
    });
    document.getElementById(`secao-${secao}`).classList.remove("oculto");
    document.getElementById("secao-titulo").textContent = tituloSecao[secao];
  }

  document.querySelectorAll(".nav-item").forEach(function (item) {
    item.addEventListener("click", function (e) {
      e.preventDefault();
      document.querySelectorAll(".nav-item").forEach(i => i.classList.remove("ativo"));
      item.classList.add("ativo");
      const secao = item.getAttribute("data-secao");
      sessionStorage.setItem("corptech-secao", secao);
      mostrarSecao(secao);
    });
  });

  // ─── HELPERS ───
  function getNomeDepto(id) {
    const d = departamentos.find(d => d.id === id);
    return d ? d.nome : "—";
  }

  function getNomePC(id) {
    const pc = computadores.find(pc => pc.id === id);
    return pc ? pc.hostname : "—";
  }

  function getNomeFuncionario(pcId) {
    const f = funcionarios.find(f => f.pc === pcId);
    return f ? f.nome : "—";
  }

  function corBarra(valor) {
    return valor > 80 ? "critico" : valor > 60 ? "medio" : "baixo";
  }

  function badgeStatus(status) {
    return `<span class="badge ${status}">${status.charAt(0).toUpperCase() + status.slice(1)}</span>`;
  }

  // ─── CHAMADOS AUTOMÁTICOS ───
  let chamadosAuto = JSON.parse(localStorage.getItem("corptech-chamados")) || [];

  function salvarChamadosAuto() {
    localStorage.setItem("corptech-chamados", JSON.stringify(chamadosAuto));
  }

  let contadorId = Date.now();

  function gerarId() {
    contadorId += 1;
    return contadorId;
  }

  function gerarProtocolo() {
    return "INC-" + String(contadorId).slice(-6);
  }

  function criarChamado(descricao, origem, prioridade) {
    const chave = `${origem}-${descricao}`;
    const existe = chamadosAuto.find(c => c.chave === chave && c.status !== "resolvido");
    if (existe) return;

    const novoId = gerarId();
    chamadosAuto.unshift({
      id:          novoId,
      protocolo:   gerarProtocolo(),
      descricao:   descricao,
      origem:      origem,
      prioridade:  prioridade,
      status:      "aberto",
      geradoEm:    Date.now(),
      resolvidoEm: null,
      chave:       chave,
    });

    salvarChamadosAuto();
  }

  // ─── DASHBOARD ───
  function renderizarDashboard() {
    document.getElementById("total-funcionarios").textContent =
      funcionarios.filter(f => f.status === "ativo").length;

    document.getElementById("total-pcs-online").textContent =
      computadores.filter(c => c.status === "online").length;

    document.getElementById("total-servidores").textContent =
      servidores.length;

    document.getElementById("total-alertas").textContent =
      alertas_seguranca.length;

    // Métricas de chamados
    const abertos     = chamadosAuto.filter(c => c.status === "aberto").length;
    const atendimento = chamadosAuto.filter(c => c.status === "atendimento").length;
    const hoje        = new Date().toDateString();
    const resolvidos  = chamadosAuto.filter(c =>
      c.status === "resolvido" &&
      new Date(c.resolvidoEm).toDateString() === hoje
    ).length;
    const total = chamadosAuto.length;
    const taxa  = total > 0
      ? Math.round((chamadosAuto.filter(c => c.status === "resolvido").length / total) * 100)
      : 0;

    document.getElementById("dash-abertos").textContent     = abertos;
    document.getElementById("dash-atendimento").textContent = atendimento;
    document.getElementById("dash-resolvidos").textContent  = resolvidos;
    document.getElementById("dash-taxa").textContent        = taxa + "%";

    // Lista de servidores no dashboard
    const listaSrv = document.getElementById("lista-servidores-dash");
    listaSrv.className = "dash-lista";
    listaSrv.innerHTML = "";

    servidores.forEach(function (s) {
      const item = document.createElement("li");
      item.classList.add("dash-item", s.status);
      item.innerHTML = `
        <div class="dash-item-info">
          <span class="dash-item-nome">${s.hostname}</span>
          <span class="dash-item-sub">${s.funcao} — ${s.ip}</span>
        </div>
        ${badgeStatus(s.status)}
      `;
      listaSrv.appendChild(item);
    });

    // Lista de alertas no dashboard
    const listaAlt = document.getElementById("lista-alertas-dash");
    listaAlt.className = "dash-lista";
    listaAlt.innerHTML = "";

    alertas_seguranca.forEach(function (a) {
      const item = document.createElement("li");
      item.classList.add("dash-item", a.severidade === "critica" ? "offline" : "alerta");
      item.innerHTML = `
        <div class="dash-item-info">
          <span class="dash-item-nome">${a.tipo}</span>
          <span class="dash-item-sub">${a.origem} → ${a.alvo}</span>
        </div>
        <span class="badge-seg ${a.severidade}">${a.severidade.charAt(0).toUpperCase() + a.severidade.slice(1)}</span>
      `;
      listaAlt.appendChild(item);
    });

    // Últimos chamados abertos
    const listaUltimos = document.getElementById("lista-ultimos-chamados");
    const ultimosVazio = document.getElementById("ultimos-chamados-vazio");
    listaUltimos.innerHTML = "";

    const ultimos = chamadosAuto
      .filter(c => c.status !== "resolvido")
      .slice(0, 5);

    if (ultimos.length === 0) {
      ultimosVazio.style.display = "block";
    } else {
      ultimosVazio.style.display = "none";
      ultimos.forEach(function (c) {
        const item = document.createElement("li");
        item.classList.add("dash-item", c.prioridade === "critica" ? "offline" : "alerta");
        item.innerHTML = `
          <div class="dash-item-info">
            <span class="dash-item-nome">${c.protocolo} — ${c.descricao}</span>
            <span class="dash-item-sub">${c.origem}</span>
          </div>
          <span class="badge-prioridade ${c.prioridade}">${c.prioridade.charAt(0).toUpperCase() + c.prioridade.slice(1)}</span>
        `;
        listaUltimos.appendChild(item);
      });
    }

    // Gráfico de chamados por prioridade
    const grafico  = document.getElementById("grafico-prioridade");
    const criticos = chamadosAuto.filter(c => c.prioridade === "critica").length;
    const altos    = chamadosAuto.filter(c => c.prioridade === "alta").length;
    const medios   = chamadosAuto.filter(c => c.prioridade === "media").length;
    const maxVal   = Math.max(criticos, altos, medios, 1);

    grafico.innerHTML = `
      <div class="grafico-linha">
        <span class="grafico-label">Crítica</span>
        <div class="grafico-barra-fundo">
          <div class="grafico-barra-fill critica" style="width:${(criticos/maxVal)*100}%"></div>
        </div>
        <span class="grafico-valor">${criticos}</span>
      </div>
      <div class="grafico-linha">
        <span class="grafico-label">Alta</span>
        <div class="grafico-barra-fundo">
          <div class="grafico-barra-fill alta" style="width:${(altos/maxVal)*100}%"></div>
        </div>
        <span class="grafico-valor">${altos}</span>
      </div>
      <div class="grafico-linha">
        <span class="grafico-label">Média</span>
        <div class="grafico-barra-fundo">
          <div class="grafico-barra-fill media" style="width:${(medios/maxVal)*100}%"></div>
        </div>
        <span class="grafico-valor">${medios}</span>
      </div>
    `;
  }

  // ─── FUNCIONÁRIOS ───
  function renderizarFuncionarios(filtro) {
    const corpo = document.getElementById("tabela-funcionarios");
    corpo.innerHTML = "";

    const lista = filtro
      ? funcionarios.filter(f =>
          f.nome.toLowerCase().includes(filtro) ||
          f.cargo.toLowerCase().includes(filtro)
        )
      : funcionarios;

    lista.forEach(function (f) {
      const linha = document.createElement("tr");
      linha.innerHTML = `
        <td><strong>${f.nome}</strong></td>
        <td>${f.cargo}</td>
        <td>${getNomeDepto(f.depto)}</td>
        <td>${f.email}</td>
        <td>${f.ramal}</td>
        <td>${getNomePC(f.pc)}</td>
        <td>${badgeStatus(f.status)}</td>
      `;
      corpo.appendChild(linha);
    });
  }

  document.getElementById("busca-funcionarios").addEventListener("input", function () {
    renderizarFuncionarios(this.value.toLowerCase());
  });

  // ─── INVENTÁRIO ───
  function renderizarInventario(deptoFiltro) {
    const filtro = document.getElementById("filtro-depto");
    if (filtro.options.length === 1) {
      departamentos.forEach(function (d) {
        const opt = document.createElement("option");
        opt.value = d.id;
        opt.textContent = d.nome;
        filtro.appendChild(opt);
      });
    }

    const corpoPC = document.getElementById("tabela-computadores");
    corpoPC.innerHTML = "";

    const busca = document.getElementById("busca-inventario").value.toLowerCase();

    const lista = computadores.filter(c => {
      const deptoOk = !deptoFiltro || deptoFiltro === "todos" || c.depto === Number(deptoFiltro);
      const buscaOk = busca === "" ||
        c.hostname.toLowerCase().includes(busca) ||
        getNomeFuncionario(c.id).toLowerCase().includes(busca) ||
        c.so.toLowerCase().includes(busca) ||
        c.tipo.toLowerCase().includes(busca);
      return deptoOk && buscaOk;
    });

    lista.forEach(function (c) {
      const linha = document.createElement("tr");
      linha.innerHTML = `
        <td><strong>${c.hostname}</strong></td>
        <td>${c.tipo}</td>
        <td>${c.so}</td>
        <td>${c.ram}</td>
        <td>${c.hd}</td>
        <td>${getNomeDepto(c.depto)}</td>
        <td>${getNomeFuncionario(c.id)}</td>
        <td>${badgeStatus(c.status)}</td>
      `;
      corpoPC.appendChild(linha);
    });

    const corpoSRV = document.getElementById("tabela-servidores");
    corpoSRV.innerHTML = "";

    servidores.forEach(function (s) {
      const corCpu   = corBarra(s.cpu);
      const corDisco = corBarra(s.disco);
      const linha = document.createElement("tr");
      linha.innerHTML = `
        <td><strong>${s.hostname}</strong></td>
        <td>${s.funcao}</td>
        <td>${s.ip}</td>
        <td>${s.so}</td>
        <td>${s.ram}</td>
        <td>
          <div class="barra-wrapper">
            <div class="barra-fundo">
              <div class="barra-progresso barra-${corCpu}" style="width:${s.cpu}%"></div>
            </div>
            <span class="barra-texto">${s.cpu}%</span>
          </div>
        </td>
        <td>
          <div class="barra-wrapper">
            <div class="barra-fundo">
              <div class="barra-progresso barra-${corDisco}" style="width:${s.disco}%"></div>
            </div>
            <span class="barra-texto">${s.disco}%</span>
          </div>
        </td>
        <td>${badgeStatus(s.status)}</td>
      `;
      corpoSRV.appendChild(linha);
    });
  }

  document.getElementById("filtro-depto").addEventListener("change", function () {
    renderizarInventario(this.value);
  });

  document.getElementById("busca-inventario").addEventListener("input", function () {
    renderizarInventario(document.getElementById("filtro-depto").value);
  });

  // ─── INFRAESTRUTURA ───
  function renderizarInfraestrutura() {
    const todos = [...computadores, ...servidores, ...dispositivos_rede];

    document.getElementById("infra-online").textContent =
      todos.filter(d => d.status === "online").length;
    document.getElementById("infra-offline").textContent =
      todos.filter(d => d.status === "offline").length;
    document.getElementById("infra-alerta").textContent =
      todos.filter(d => d.status === "alerta").length;

    const cpuMedia = Math.round(
      servidores.reduce((acc, s) => acc + s.cpu, 0) / servidores.length
    );
    document.getElementById("infra-cpu").textContent = cpuMedia + "%";

    const corpo = document.getElementById("tabela-rede");
    corpo.innerHTML = "";

    dispositivos_rede.forEach(function (d) {
      const linha = document.createElement("tr");
      linha.innerHTML = `
        <td><strong>${d.hostname}</strong></td>
        <td>${d.tipo}</td>
        <td>${d.ip}</td>
        <td>${d.portas}</td>
        <td>${badgeStatus(d.status)}</td>
      `;
      corpo.appendChild(linha);
    });
  }

  // ─── SEGURANÇA ───
  function renderizarSeguranca() {
    document.getElementById("seg-criticos").textContent =
      alertas_seguranca.filter(a => a.severidade === "critica").length;
    document.getElementById("seg-altos").textContent =
      alertas_seguranca.filter(a => a.severidade === "alta").length;
    document.getElementById("seg-medios").textContent =
      alertas_seguranca.filter(a => a.severidade === "media").length;
    document.getElementById("seg-total").textContent =
      alertas_seguranca.length;

    const corpo = document.getElementById("tabela-seguranca");
    corpo.innerHTML = "";

    alertas_seguranca.forEach(function (a) {
      const linha = document.createElement("tr");
      linha.innerHTML = `
        <td>${a.horario}</td>
        <td><strong>${a.tipo}</strong></td>
        <td>${a.origem}</td>
        <td>${a.alvo}</td>
        <td><span class="badge-seg ${a.severidade}">${a.severidade.charAt(0).toUpperCase() + a.severidade.slice(1)}</span></td>
      `;
      corpo.appendChild(linha);
    });
  }

  // ─── ANALISAR AMBIENTE ───
  function analisarAmbiente() {
    servidores.forEach(function (s) {
      if (s.status === "offline") {
        criarChamado(`Servidor offline — ${s.funcao}`, s.hostname, "critica");
      }
      if (s.cpu > 80) {
        criarChamado(`CPU crítica (${s.cpu}%) — ${s.funcao}`, s.hostname, "alta");
      }
      if (s.disco > 85) {
        criarChamado(`Disco crítico (${s.disco}%) — ${s.funcao}`, s.hostname, "alta");
      }
      if (s.status === "alerta") {
        criarChamado(`Servidor em alerta — ${s.funcao}`, s.hostname, "media");
      }
    });

    computadores.forEach(function (c) {
      if (c.status === "offline") {
        criarChamado(`PC offline — ${c.hostname}`, c.hostname, "alta");
      }
      if (c.status === "alerta") {
        criarChamado(`PC em alerta — ${c.hostname}`, c.hostname, "media");
      }
    });

    dispositivos_rede.forEach(function (d) {
      if (d.status === "offline") {
        criarChamado(`Dispositivo de rede offline — ${d.tipo}`, d.hostname, "critica");
      }
    });

    alertas_seguranca.forEach(function (a) {
      if (a.severidade === "critica") {
        criarChamado(`Segurança: ${a.tipo}`, a.origem, "critica");
      }
      if (a.severidade === "alta") {
        criarChamado(`Segurança: ${a.tipo}`, a.origem, "alta");
      }
    });

    renderizarChamadosAuto();
  }

  // Eventos aleatórios
  const eventosAleatorios = [
    { descricao: "Falha de autenticação repetida",     origem: "SRV-DC-01",     prioridade: "alta"    },
    { descricao: "Lentidão na rede detectada",         origem: "SW-CORE-01",    prioridade: "media"   },
    { descricao: "Backup não executado",               origem: "SRV-BACKUP-01", prioridade: "alta"    },
    { descricao: "Serviço de e-mail instável",         origem: "SRV-MAIL-01",   prioridade: "media"   },
    { descricao: "Tentativa de acesso externo negada", origem: "FW-01",         prioridade: "critica" },
    { descricao: "Atualização de sistema pendente",    origem: "PC-COM-003",    prioridade: "media"   },
    { descricao: "Temperatura elevada no servidor",    origem: "SRV-DB-01",     prioridade: "alta"    },
    { descricao: "Usuário bloqueado no domínio",       origem: "SRV-DC-01",     prioridade: "media"   },
  ];

  function gerarEventoAleatorio() {
    const evento = eventosAleatorios[Math.floor(Math.random() * eventosAleatorios.length)];
    criarChamado(evento.descricao, evento.origem, evento.prioridade);
    renderizarChamadosAuto();
    renderizarDashboard();
  }

  // ─── RENDERIZAR CHAMADOS ───
  function renderizarChamadosAuto() {
    const filtroSt = document.getElementById("filtro-cham-status").value;
    const filtroPr = document.getElementById("filtro-cham-prioridade").value;

    const filtroData = document.getElementById("filtro-cham-data").value;

    const filtrados = chamadosAuto.filter(c => {
      if (c.status === "resolvido") return false;
      const stOk   = filtroSt === "todos" || c.status === filtroSt;
      const prOk   = filtroPr === "todos" || c.prioridade === filtroPr;
      const dataOk = filtroData === "" ||
        new Date(c.geradoEm).toISOString().slice(0, 10) === filtroData;
      return stOk && prOk && dataOk;
    });

    const corpo = document.getElementById("tabela-chamados-auto");
    const vazio = document.getElementById("chamados-vazio");
    corpo.innerHTML = "";

    if (filtrados.length === 0) {
      vazio.style.display = "block";
      atualizarMetricasChamados();
      return;
    }

    vazio.style.display = "none";

    filtrados.forEach(function (c) {
      const data  = new Date(c.geradoEm).toLocaleString("pt-BR");
      const linha = document.createElement("tr");

      const btnAtender = c.status === "aberto"
        ? `<button type="button" class="btn-acao btn-atender" data-id="${c.id}">Atender</button>`
        : "";

      const btnResolver = c.status !== "resolvido"
        ? `<button type="button" class="btn-acao btn-resolver" data-id="${c.id}">Resolver</button>`
        : "";

      linha.innerHTML = `
        <td><strong>${c.protocolo}</strong></td>
        <td>${c.descricao}</td>
        <td>${c.origem}</td>
        <td><span class="badge-prioridade ${c.prioridade}">${c.prioridade.charAt(0).toUpperCase() + c.prioridade.slice(1)}</span></td>
        <td><span class="badge ${c.status}">${c.status === "atendimento" ? "Em Atendimento" : c.status.charAt(0).toUpperCase() + c.status.slice(1)}</span></td>
        <td>${data}</td>
        <td>${btnAtender}${btnResolver}</td>
      `;
      corpo.appendChild(linha);
    });

    atualizarMetricasChamados();
    renderizarDashboard();
  }

  function atualizarMetricasChamados() {
    document.getElementById("cham-total").textContent =
      chamadosAuto.filter(c => c.status !== "resolvido").length;
    document.getElementById("cham-atendimento").textContent =
      chamadosAuto.filter(c => c.status === "atendimento").length;
    document.getElementById("cham-criticos").textContent =
      chamadosAuto.filter(c => c.prioridade === "critica" && c.status !== "resolvido").length;
    document.getElementById("cham-resolvidos").textContent =
      chamadosAuto.filter(c => c.status === "resolvido").length;
  }

  // ─── AÇÕES NOS CHAMADOS ───
  document.getElementById("secao-chamados").addEventListener("click", function (e) {
    if (!e.target.classList.contains("btn-atender") && !e.target.classList.contains("btn-resolver")) return;

    const id = Number(e.target.getAttribute("data-id"));
    if (!id) return;

    const chamado = chamadosAuto.find(c => c.id === id);
    if (!chamado) return;

    if (e.target.classList.contains("btn-atender")) {
      chamado.status       = "atendimento";
      chamado.atendidoPor  = sessao.nome;
      chamado.atendidoEm   = Date.now();
      salvarChamadosAuto();
      renderizarChamadosAuto();
    }

    if (e.target.classList.contains("btn-resolver")) {
      chamado.status       = "resolvido";
      chamado.resolvidoEm  = Date.now();
      chamado.resolvidoPor = sessao.nome;
      salvarChamadosAuto();
      renderizarChamadosAuto();
      renderizarHistorico();
    }
  });

  // ─── FILTROS ───
  document.getElementById("filtro-cham-status").addEventListener("change", renderizarChamadosAuto);
  document.getElementById("filtro-cham-prioridade").addEventListener("change", renderizarChamadosAuto);
  document.getElementById("filtro-cham-data").addEventListener("change", renderizarChamadosAuto);

  document.getElementById("btn-limpar-filtros").addEventListener("click", function () {
    document.getElementById("filtro-cham-status").value    = "todos";
    document.getElementById("filtro-cham-prioridade").value = "todos";
    document.getElementById("filtro-cham-data").value      = "";
    renderizarChamadosAuto();
  });

  // ─── LIMPAR CHAMADOS ───
  document.getElementById("btn-limpar-chamados").addEventListener("click", function () {
    chamadosAuto = chamadosAuto.filter(c => c.status !== "resolvido");
    salvarChamadosAuto();
    renderizarChamadosAuto();
  });

  // ─── HISTÓRICO ───
  function renderizarHistorico() {
    const resolvidos = chamadosAuto.filter(c => c.status === "resolvido");
    const corpo      = document.getElementById("tabela-historico");
    const vazio      = document.getElementById("historico-vazio");
    corpo.innerHTML  = "";

    if (resolvidos.length === 0) {
      vazio.style.display = "block";
      return;
    }

    vazio.style.display = "none";

    resolvidos.forEach(function (c) {
      const linha = document.createElement("tr");
      linha.innerHTML = `
        <td><strong>${c.protocolo}</strong></td>
        <td>${c.descricao}</td>
        <td>${c.origem}</td>
        <td><span class="badge-prioridade ${c.prioridade}">${c.prioridade.charAt(0).toUpperCase() + c.prioridade.slice(1)}</span></td>
        <td>${new Date(c.geradoEm).toLocaleString("pt-BR")}</td>
        <td>${c.resolvidoEm ? new Date(c.resolvidoEm).toLocaleString("pt-BR") : "—"}</td>
        <td>${c.resolvidoPor || "—"}</td>
      `;
      corpo.appendChild(linha);
    });
  }

      // ─── EXPORTAR HISTÓRICO ───
  document.getElementById("btn-exportar-historico").addEventListener("click", function () {
    const resolvidos = chamadosAuto.filter(c => c.status === "resolvido");
    if (resolvidos.length === 0) {
      document.getElementById("modal-exportar-vazio").classList.remove("oculto");
      return;
    }
    document.getElementById("modal-exportar").classList.remove("oculto");
  });

  document.getElementById("modal-exportar-cancelar").addEventListener("click", function () {
    document.getElementById("modal-exportar").classList.add("oculto");
  });
  document.getElementById("modal-exportar-vazio-ok").addEventListener("click", function () {
    document.getElementById("modal-exportar-vazio").classList.add("oculto");
  });

  document.getElementById("modal-exportar-pdf").addEventListener("click", function () {
    document.getElementById("modal-exportar").classList.add("oculto");
    const resolvidos = chamadosAuto.filter(c => c.status === "resolvido");

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text("Relatório de Chamados Resolvidos — CorpTech Manager", 14, 20);
    doc.setFontSize(10);
    doc.text(`Gerado em: ${new Date().toLocaleString("pt-BR")}`, 14, 28);
    doc.text(`Analista: ${sessao.nome} — ${sessao.cargo}`, 14, 34);

    const colunas = ["Protocolo", "Descrição", "Origem", "Prioridade", "Resolvido em", "Resolvido por"];
    const linhas  = resolvidos.map(c => [
      c.protocolo,
      c.descricao,
      c.origem,
      c.prioridade.charAt(0).toUpperCase() + c.prioridade.slice(1),
      c.resolvidoEm ? new Date(c.resolvidoEm).toLocaleString("pt-BR") : "—",
      c.resolvidoPor || "—",
    ]);

    doc.autoTable({
      head: [colunas],
      body: linhas,
      startY: 42,
      styles: { fontSize: 9 },
      headStyles: { fillColor: [17, 24, 39] },
    });

    doc.save("historico-chamados.pdf");
  });

  // ─── LIMPAR HISTÓRICO ───
  document.getElementById("btn-limpar-historico").addEventListener("click", function () {
    chamadosAuto = chamadosAuto.filter(c => c.status !== "resolvido");
    salvarChamadosAuto();
    renderizarHistorico();
    renderizarDashboard();
  });

  document.getElementById("modal-exportar-excel").addEventListener("click", function () {
    document.getElementById("modal-exportar").classList.add("oculto");
    const resolvidos = chamadosAuto.filter(c => c.status === "resolvido");

    const dados = resolvidos.map(c => ({
      Protocolo:       c.protocolo,
      Descrição:       c.descricao,
      Origem:          c.origem,
      Prioridade:      c.prioridade.charAt(0).toUpperCase() + c.prioridade.slice(1),
      "Gerado em":     new Date(c.geradoEm).toLocaleString("pt-BR"),
      "Resolvido em":  c.resolvidoEm ? new Date(c.resolvidoEm).toLocaleString("pt-BR") : "—",
      "Resolvido por": c.resolvidoPor || "—",
    }));

    const planilha = XLSX.utils.json_to_sheet(dados);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, planilha, "Histórico");
    XLSX.writeFile(workbook, "historico-chamados.xlsx");
  });

  // ─── INICIALIZAÇÃO ───
  atualizarRelogio();
  renderizarDashboard();
  renderizarFuncionarios();
  renderizarInventario();
  renderizarInfraestrutura();
  renderizarSeguranca();
  analisarAmbiente();
  renderizarHistorico();
  const secaoSalva = sessionStorage.getItem("corptech-secao") || "dashboard";
  mostrarSecao(secaoSalva);
  document.querySelectorAll(".nav-item").forEach(i => i.classList.remove("ativo"));
  document.querySelector(`[data-secao="${secaoSalva}"]`).classList.add("ativo");

  setInterval(atualizarRelogio, 1000);
  setInterval(gerarEventoAleatorio, 120000);

});