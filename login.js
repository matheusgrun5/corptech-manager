// ─── USUÁRIOS DO SISTEMA ───
const usuarios = [
  { usuario: "carlos.eduardo", senha: "ti@2024",   nome: "Carlos Eduardo",  cargo: "Analista N1"    },
  { usuario: "fernanda.lima",  senha: "gest@2024",  nome: "Fernanda Lima",   cargo: "Gestora de TI"  },
  { usuario: "ricardo.souza",  senha: "sup@2024",   nome: "Ricardo Souza",   cargo: "Suporte N1"     },
];

// Redireciona para o sistema se já estiver logado
const sessao = JSON.parse(sessionStorage.getItem("corptech-sessao"));
if (sessao) {
  window.location.href = "index.html";
}

// Toggle mostrar/ocultar senha
const toggleSenha = document.getElementById("toggleSenha");
const inputSenha  = document.getElementById("senha");

const olhoAberto = `
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
    <circle cx="12" cy="12" r="3"></circle>
  </svg>`;

const olhoFechado = `
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
    <line x1="1" y1="1" x2="23" y2="23"></line>
  </svg>`;

toggleSenha.addEventListener("click", function () {
  const visivel = inputSenha.type === "text";
  inputSenha.type = visivel ? "password" : "text";
  toggleSenha.innerHTML = visivel ? olhoAberto : olhoFechado;
  toggleSenha.setAttribute("aria-label", visivel ? "Mostrar senha" : "Ocultar senha");
});

// Login
document.getElementById("formLogin").addEventListener("submit", function (e) {
  e.preventDefault();

  const usuario = document.getElementById("usuario").value.trim();
  const senha   = document.getElementById("senha").value;
  const erro    = document.getElementById("erro-login");

  const encontrado = usuarios.find(u => u.usuario === usuario && u.senha === senha);

  if (encontrado) {
    sessionStorage.setItem("corptech-sessao", JSON.stringify({
      usuario: encontrado.usuario,
      nome:    encontrado.nome,
      cargo:   encontrado.cargo,
    }));
    window.location.href = "index.html";
  } else {
    erro.classList.remove("oculto");
    document.getElementById("senha").value = "";
  }
});