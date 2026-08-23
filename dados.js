// ─── EMPRESA ───
const empresa = {
  nome:    "CorpTech Solutions",
  cnpj:    "12.345.678/0001-99",
  setor:   "Tecnologia da Informação",
  cidade:  "São Paulo, SP",
  fundacao: "2018",
};

// ─── DEPARTAMENTOS ───
const departamentos = [
  { id: 1, nome: "Tecnologia da Informação", sigla: "TI",  ramal: "1001" },
  { id: 2, nome: "Financeiro",               sigla: "FIN", ramal: "1002" },
  { id: 3, nome: "Recursos Humanos",         sigla: "RH",  ramal: "1003" },
  { id: 4, nome: "Comercial",                sigla: "COM", ramal: "1004" },
  { id: 5, nome: "Operações",                sigla: "OPS", ramal: "1005" },
];

// ─── FUNCIONÁRIOS ───
const funcionarios = [
  { id: 1,  nome: "Carlos Eduardo",   cargo: "Analista de TI",         depto: 1, pc: 1,  ramal: "1011", email: "carlos.eduardo@corptech.com.br",   status: "ativo" },
  { id: 2,  nome: "Fernanda Lima",    cargo: "Gestora de TI",          depto: 1, pc: 2,  ramal: "1012", email: "fernanda.lima@corptech.com.br",    status: "ativo" },
  { id: 3,  nome: "Ricardo Souza",    cargo: "Suporte N1",             depto: 1, pc: 3,  ramal: "1013", email: "ricardo.souza@corptech.com.br",    status: "ativo" },
  { id: 4,  nome: "Amanda Costa",     cargo: "Analista Financeiro",    depto: 2, pc: 4,  ramal: "1021", email: "amanda.costa@corptech.com.br",     status: "ativo" },
  { id: 5,  nome: "Bruno Martins",    cargo: "Gerente Financeiro",     depto: 2, pc: 5,  ramal: "1022", email: "bruno.martins@corptech.com.br",    status: "ativo" },
  { id: 6,  nome: "Juliana Pereira",  cargo: "Analista de RH",         depto: 3, pc: 6,  ramal: "1031", email: "juliana.pereira@corptech.com.br",  status: "ativo" },
  { id: 7,  nome: "Marcos Oliveira",  cargo: "Gerente de RH",          depto: 3, pc: 7,  ramal: "1032", email: "marcos.oliveira@corptech.com.br",  status: "ativo" },
  { id: 8,  nome: "Patricia Santos",  cargo: "Analista Comercial",     depto: 4, pc: 8,  ramal: "1041", email: "patricia.santos@corptech.com.br",  status: "ativo" },
  { id: 9,  nome: "Diego Ferreira",   cargo: "Gerente Comercial",      depto: 4, pc: 9,  ramal: "1042", email: "diego.ferreira@corptech.com.br",   status: "ativo" },
  { id: 10, nome: "Camila Rodrigues", cargo: "Analista de Operações",  depto: 5, pc: 10, ramal: "1051", email: "camila.rodrigues@corptech.com.br", status: "ativo" },
  { id: 11, nome: "Thiago Alves",     cargo: "Gerente de Operações",   depto: 5, pc: 11, ramal: "1052", email: "thiago.alves@corptech.com.br",     status: "ativo" },
  { id: 12, nome: "Larissa Nunes",    cargo: "Assistente Comercial",   depto: 4, pc: 12, ramal: "1043", email: "larissa.nunes@corptech.com.br",    status: "ativo" },
];

// ─── INVENTÁRIO DE PCs ───
const computadores = [
  { id: 1,  hostname: "PC-TI-001",  tipo: "Desktop",  so: "Windows 11 Pro", ram: "16GB", hd: "SSD 512GB", status: "online",  depto: 1 },
  { id: 2,  hostname: "PC-TI-002",  tipo: "Notebook", so: "Windows 11 Pro", ram: "16GB", hd: "SSD 256GB", status: "online",  depto: 1 },
  { id: 3,  hostname: "PC-TI-003",  tipo: "Desktop",  so: "Windows 10 Pro", ram: "8GB",  hd: "HDD 1TB",   status: "alerta",  depto: 1 },
  { id: 4,  hostname: "PC-FIN-001", tipo: "Desktop",  so: "Windows 11 Pro", ram: "8GB",  hd: "SSD 256GB", status: "online",  depto: 2 },
  { id: 5,  hostname: "PC-FIN-002", tipo: "Notebook", so: "Windows 11 Pro", ram: "16GB", hd: "SSD 512GB", status: "online",  depto: 2 },
  { id: 6,  hostname: "PC-RH-001",  tipo: "Desktop",  so: "Windows 10 Pro", ram: "8GB",  hd: "HDD 500GB", status: "offline", depto: 3 },
  { id: 7,  hostname: "PC-RH-002",  tipo: "Desktop",  so: "Windows 11 Pro", ram: "8GB",  hd: "SSD 256GB", status: "online",  depto: 3 },
  { id: 8,  hostname: "PC-COM-001", tipo: "Notebook", so: "Windows 11 Pro", ram: "16GB", hd: "SSD 512GB", status: "online",  depto: 4 },
  { id: 9,  hostname: "PC-COM-002", tipo: "Desktop",  so: "Windows 10 Pro", ram: "8GB",  hd: "HDD 1TB",   status: "online",  depto: 4 },
  { id: 10, hostname: "PC-OPS-001", tipo: "Desktop",  so: "Windows 11 Pro", ram: "8GB",  hd: "SSD 256GB", status: "online",  depto: 5 },
  { id: 11, hostname: "PC-OPS-002", tipo: "Notebook", so: "Windows 11 Pro", ram: "16GB", hd: "SSD 512GB", status: "online",  depto: 5 },
  { id: 12, hostname: "PC-COM-003", tipo: "Desktop",  so: "Windows 10 Pro", ram: "4GB",  hd: "HDD 500GB", status: "alerta",  depto: 4 },
];

// ─── SERVIDORES ───
const servidores = [
  { id: 1, hostname: "SRV-DC-01",    funcao: "Controlador de Domínio", ip: "192.168.1.1",  so: "Windows Server 2022", ram: "32GB", cpu: 45, disco: 60, status: "online"  },
  { id: 2, hostname: "SRV-FILE-01",  funcao: "Servidor de Arquivos",   ip: "192.168.1.2",  so: "Windows Server 2019", ram: "16GB", cpu: 30, disco: 78, status: "online"  },
  { id: 3, hostname: "SRV-MAIL-01",  funcao: "Servidor de E-mail",     ip: "192.168.1.3",  so: "Linux Ubuntu 22.04",  ram: "16GB", cpu: 55, disco: 45, status: "online"  },
  { id: 4, hostname: "SRV-BACKUP-01",funcao: "Servidor de Backup",     ip: "192.168.1.4",  so: "Windows Server 2019", ram: "8GB",  cpu: 10, disco: 92, status: "alerta"  },
  { id: 5, hostname: "SRV-WEB-01",   funcao: "Servidor Web",           ip: "192.168.1.5",  so: "Linux Ubuntu 22.04",  ram: "8GB",  cpu: 65, disco: 40, status: "online"  },
  { id: 6, hostname: "SRV-DB-01",    funcao: "Banco de Dados",         ip: "192.168.1.6",  so: "Linux Ubuntu 22.04",  ram: "32GB", cpu: 80, disco: 55, status: "alerta"  },
];

// ─── REDE ───
const dispositivos_rede = [
  { id: 1, hostname: "SW-CORE-01",  tipo: "Switch Core",       ip: "192.168.1.250", portas: 48, status: "online"  },
  { id: 2, hostname: "SW-ACESSO-01",tipo: "Switch de Acesso",  ip: "192.168.1.251", portas: 24, status: "online"  },
  { id: 3, hostname: "FW-01",       tipo: "Firewall",          ip: "192.168.1.254", portas: 8,  status: "online"  },
  { id: 4, hostname: "AP-01",       tipo: "Access Point",      ip: "192.168.1.200", portas: 1,  status: "offline" },
];

// ─── ALERTAS DE SEGURANÇA ───
const alertas_seguranca = [
  { id: 1, tipo: "Tentativa de acesso negada", origem: "192.168.2.45",  alvo: "SRV-DC-01",    horario: "08:14:32", severidade: "alta"   },
  { id: 2, tipo: "Antivírus desatualizado",    origem: "PC-COM-003",    alvo: "PC-COM-003",   horario: "09:02:11", severidade: "media"  },
  { id: 3, tipo: "Disco crítico",              origem: "SRV-BACKUP-01", alvo: "SRV-BACKUP-01",horario: "09:45:00", severidade: "critica"},
  { id: 4, tipo: "Login fora do horário",      origem: "PC-FIN-002",    alvo: "SRV-FILE-01",  horario: "11:32:44", severidade: "media"  },
  { id: 5, tipo: "CPU elevada",                origem: "SRV-DB-01",     alvo: "SRV-DB-01",    horario: "12:01:55", severidade: "alta"   },
];