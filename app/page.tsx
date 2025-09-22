"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Filter,
  MapPin,
  Briefcase,
  GraduationCap,
  Clock,
  Users,
  BadgeCheck,
  Accessibility,
  Shield,
  SunMoon,
  ChevronDown,
  Copy,
  Target,
  ShoppingCart,
  Utensils,
  Paintbrush,
  Wrench,
  School,
  Bed,
  Building2,
  LifeBuoy,
  Scissors,
} from "lucide-react";

// =========================================================
// CONFIG
// =========================================================

// Troque essa URL se quiser usar outra imagem do brasão
const BRASAO_URL =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Bras%C3%A3o_de_S%C3%A3o_Sebasti%C3%A3o_%28S%C3%A3o_Paulo%29.svg/240px-Bras%C3%A3o_de_S%C3%A3o_Sebasti%C3%A3o_%28S%C3%A3o_Paulo%29.svg.png";

const FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScaRi6b_bSB6VLYxcewTu2K11-viL6QYaWh9rdLGmdYTACVGA/viewform?usp=dialog";

// =========================================================
// BASE DE DADOS (sem Motorista de Caminhão)
// =========================================================
const RAW_JOBS = [
  {
    codigo: "8632215",
    titulo: "Ajudante de Garçom",
    vagas: 2,
    escolaridade: "Ensino Médio completo",
    experiencia: "03 meses",
    atividades:
      "Atender apoio no salão; apoio a garçons; organização de mesas; suporte geral no atendimento.",
    horario: "Noturno",
    genero: "M/F",
    regioes: ["Região Central de São Sebastião"],
  },
  {
    codigo: "8628971",
    titulo: "Ajudante de Pintura",
    vagas: 2,
    escolaridade: "Ensino Médio completo",
    experiencia: "06 meses",
    atividades:
      "Analisar e preparar superfícies a serem pintadas, calcular materiais, polir e retocar superfícies pintadas, secar superfícies e reparar equipamentos.",
    genero: "M",
    regioes: ["Todas as regiões de São Sebastião"],
  },
  {
    codigo: "8607064",
    titulo: "Atendente de Balcão",
    vagas: 1,
    escolaridade: "Ensino Médio completo",
    experiencia: "06 meses",
    atividades:
      "Atendimento ao cliente; vendas; emissão de pedidos; reposição de mercadorias; pacote office; disponibilidade para São Sebastião e Ilhabela aos sábados.",
    genero: "M/F",
    regioes: [
      "Região Central de São Sebastião",
      "Costa Norte de São Sebastião",
      "Ilhabela",
    ],
  },
  {
    codigo: "8632343",
    titulo: "Atendente de Loja",
    vagas: 1,
    escolaridade: "Ensino Médio completo",
    atividades: "Atendimento ao cliente e organização da seção.",
    genero: "M",
    regioes: ["Costa Sul de São Sebastião"],
  },
  {
    codigo: "8632404",
    titulo: "Atendente de Loja",
    vagas: 1,
    escolaridade: "Ensino Médio completo",
    atividades: "Atendimento ao cliente e organização da seção.",
    genero: "M",
    regioes: ["Região Central de São Sebastião", "Costa Norte de São Sebastião"],
  },
  {
    codigo: "8602301",
    titulo: "Atendente de Salão",
    vagas: 1,
    escolaridade: "Ensino Médio completo",
    experiencia: "06 meses",
    atividades:
      "Atender clientes, anotar pedidos, servir mesas, organizar salão, higienizar utensílios, auxiliar no buffet.",
    genero: "M/F",
    regioes: ["Todas as regiões de São Sebastião"],
  },
  {
    codigo: "8642982",
    titulo: "Atendente - Garçonete",
    vagas: 1,
    escolaridade: "Ensino Médio completo",
    atividades:
      "Atender mesas, auxiliar na organização do local e ocasionalmente receber pedidos pelo WhatsApp.",
    genero: "F",
    regioes: ["Região Central de São Sebastião", "Costa Norte de São Sebastião"],
  },
  {
    codigo: "8588130",
    titulo: "Atendente - Vendedor(a)",
    vagas: 2,
    escolaridade: "Ensino Médio completo",
    experiencia: "06 meses na CTPS",
    atividades:
      "Vendas; necessário conhecimento em cálculos matemáticos e informática.",
    genero: "M/F",
    regioes: ["Todas as regiões de São Sebastião"],
  },
  {
    codigo: "8604401",
    titulo: "Auxiliar de Cozinha",
    vagas: 2,
    escolaridade: "Ensino Médio completo",
    atividades:
      "Cozinhar de forma criativa; preparar lanches; diferencial: confeitaria/panificação.",
    genero: "M/F",
    regioes: ["Região Central de São Sebastião", "Costa Norte de São Sebastião"],
  },
  {
    codigo: "8618131",
    titulo: "Auxiliar de Cozinha",
    vagas: 2,
    genero: "M/F",
    regioes: ["Costa Sul de São Sebastião"],
  },
  {
    codigo: "8619772",
    titulo: "Auxiliar de Desenvolvimento Infantil",
    vagas: 7,
    escolaridade: "Ensino Médio completo",
    atividades:
      "Auxiliar no desenvolvimento da criança na primeira infância, incluindo cuidados básicos.",
    genero: "F",
    regioes: ["Costa Sul de São Sebastião (Maresias e Boiçucanga)"],
    pcd: true,
  },
  {
    codigo: "8583792",
    titulo: "Auxiliar de Limpeza",
    vagas: 1,
    experiencia: "06 meses",
    atividades:
      "Realizar limpeza da loja: showroom, estoque, calçada, cozinha, banheiro.",
    genero: "M/F",
    regioes: ["Costa Sul de São Sebastião"],
  },
  {
    codigo: "8637908",
    titulo: "Auxiliar de Limpeza",
    vagas: 1,
    atividades: "Serviços de limpeza e copa.",
    genero: "M/F",
    regioes: ["Todas as regiões de São Sebastião"],
  },
  {
    codigo: "8578607",
    titulo: "Auxiliar de Manutenção",
    vagas: 2,
    atividades:
      "Manutenções em geral em pousada, limpeza de áreas comuns, auxiliar no café da manhã e atendimento; horários alternados e finais de semana.",
    genero: "M",
    regioes: ["Costa Sul de São Sebastião"],
  },
  {
    codigo: "8580884",
    titulo: "Auxiliar de Manutenção",
    vagas: 1,
    experiencia: "03 meses",
    atividades: "Noções de hidráulica, elétrica e alvenaria.",
    genero: "M",
    regioes: ["Costa Sul de São Sebastião"],
  },
  {
    codigo: "8591510",
    titulo: "Auxiliar de Manutenção Predial",
    vagas: 1,
    escolaridade: "Ensino Médio completo",
    experiencia: "06 meses na CTPS",
    atividades:
      "Conservação e reparo, consertos elétricos/hidráulicos, pintura, manutenção de portas, janelas e equipamentos. Aceita PCD.",
    genero: "M/F",
    regioes: ["Região Central de São Sebastião", "Costa Norte de São Sebastião"],
    pcd: true,
  },
  {
    codigo: "8632237",
    titulo: "Auxiliar de Manutenção Predial",
    vagas: 1,
    escolaridade: "Ensino Médio completo",
    experiencia: "06 meses",
    atividades:
      "Alvenaria, pintura, marcenaria, elétrica residencial, hidráulica, manutenção de piscina, telhado, bombas, caixas d’água e jardinagem.",
    genero: "M",
    regioes: ["Costa Sul de São Sebastião"],
  },
  {
    codigo: "8592274",
    titulo: "Aux. Técnico de Scooter e Bicicleta Elétrica",
    vagas: 1,
    escolaridade: "Ensino Médio completo",
    experiencia: "06 meses",
    atividades:
      "Montagem e manutenção geral de scooter e bicicletas elétricas; treinamento disponível; mecânica e circuitos elétricos básicos.",
    genero: "M/F",
    regioes: ["Região Central de São Sebastião", "Costa Norte de São Sebastião"],
  },
  {
    codigo: "8638638",
    titulo: "Balconista",
    vagas: 1,
    escolaridade: "Ensino Fundamental completo",
    atividades: "Atendimento ao público e rotinas do balcão.",
    genero: "M",
    regioes: ["Região Central de São Sebastião"],
    temporario: true,
  },
  {
    codigo: "8607165",
    titulo: "Cabeleireira",
    vagas: 2,
    escolaridade: "Ensino Fundamental completo",
    experiencia: "03 meses",
    atividades: "Atendimento ao cliente, aplicação de produtos e manuseio de químicas.",
    genero: "F",
    regioes: ["Região Central de São Sebastião"],
  },
  {
    codigo: "8602312",
    titulo: "Caixa",
    vagas: 1,
    escolaridade: "Ensino Médio completo",
    experiencia: "06 meses",
    atividades:
      "Registrar vendas, processar pagamentos, emitir NF, fechamento, organização e apoio à equipe.",
    genero: "F",
    regioes: ["Todas as regiões de São Sebastião"],
  },
  {
    codigo: "8617223",
    titulo: "Camareira",
    vagas: 1,
    experiencia: "05 meses",
    atividades: "Limpeza geral de pousada e auxílio no café da manhã.",
    genero: "F",
    regioes: ["Região Central de São Sebastião"],
  },
  {
    codigo: "8632302",
    titulo: "Camareira de Hotel",
    vagas: 1,
    escolaridade: "Ensino Médio completo",
    experiencia: "06 meses",
    horario: "07h às 15h (seg a dom)",
    atividades:
      "Preparo de itens de café da manhã, limpeza de quartos e arrumação de camas; referências são diferencial.",
    genero: "F",
    regioes: ["Costa Sul de São Sebastião"],
    temporario: true,
    periodo: "20/12/2025 a 20/02/2026",
  },
  {
    codigo: "8618138",
    titulo: "Camareiro(a) - Auxiliar de Lavanderia",
    vagas: 2,
    genero: "M/F",
    regioes: ["Costa Sul de São Sebastião"],
  },
  {
    codigo: "8586280",
    titulo: "Caseiro - Doméstica (casal)",
    vagas: 1,
    escolaridade: "Ensino Fundamental completo",
    experiencia: "06 meses",
    atividades:
      "Manutenção e conservação geral da casa, jardim, piscina; pequenos reparos; limpeza, organização, lavar/passar, cozinhar e atendimento a hóspedes. Morar no local (Baraqueçaba).",
    genero: "M/F",
    regioes: ["Baraqueçaba (São Sebastião)"],
  },
  {
    codigo: "8596883",
    titulo: "Consultor(a) de Beleza",
    vagas: 10,
    escolaridade: "Ensino Fundamental completo",
    atividades:
      "Vendas e consultoria de produtos de beleza e bem-estar; relacionamento com clientes; presencial ou internet.",
    genero: "M/F",
    regioes: ["Costa Sul de São Sebastião"],
    pcd: true,
  },
  {
    codigo: "8618049",
    titulo: "Cozinheiro(a)",
    vagas: 1,
    genero: "M/F",
    regioes: ["Costa Sul de São Sebastião"],
  },
  {
    codigo: "8577670",
    titulo: "Divulgador(a) Externo(a)",
    vagas: 1,
    atividades: "Experiência com vendas; mídias sociais e atendimento são diferenciais.",
    genero: "M/F",
    regioes: ["Todas as regiões de São Sebastião"],
  },
  {
    codigo: "8577037",
    titulo: "Faxineira",
    vagas: 1,
    horario: "14h às 22h",
    genero: "F",
    regioes: ["Costa Sul de São Sebastião"],
  },
  {
    codigo: "8619756",
    titulo: "Garçom",
    vagas: 3,
    escolaridade: "Ensino Médio completo",
    experiencia: "06 meses",
    horario: "Diurno e Noturno",
    genero: "M/F",
    regioes: ["Região Central de São Sebastião", "Costa Norte de São Sebastião"],
  },
  {
    codigo: "8617994",
    titulo: "Garçom - Garçonete",
    vagas: 3,
    atividades: "Atendimento no deck, praia e café da manhã.",
    genero: "M/F",
    regioes: ["Costa Sul de São Sebastião"],
  },
  {
    codigo: "8634929",
    titulo: "Garçonete",
    vagas: 1,
    experiencia: "03 meses (ou atendimento)",
    atividades:
      "Atender ao público, organizar o buffet de café da manhã, lavar louça.",
    genero: "M/F",
    regioes: ["Costa Sul de São Sebastião"],
  },
  {
    codigo: "8607070",
    titulo: "Gerente de Loja",
    vagas: 1,
    escolaridade: "Ensino Médio completo",
    experiencia: "06 meses",
    atividades:
      "Gerenciar varejo, coordenar equipe, abertura/fechamento da loja e do caixa; pacote office, gestão de resultados e treinamento.",
    genero: "M/F",
    regioes: ["Região Central de São Sebastião", "Costa Norte de São Sebastião"],
  },
  {
    codigo: "8604476",
    titulo: "Manutenção Geral",
    vagas: 1,
    experiencia: "06 meses",
    atividades:
      "Manutenção geral de elétrica e hidráulica básica, serviços de pintura, jardim, piscina e limpeza.",
    genero: "M",
    regioes: ["Costa Sul de São Sebastião"],
  },
  {
    codigo: "8629017",
    titulo: "Mecânico Industrial",
    vagas: 1,
    escolaridade: "Ensino Médio completo",
    experiencia: "06 meses",
    atividades:
      "Manutenção em componentes, equipamentos e máquinas industriais; inspeção, lubrificação, montagem e documentação técnica.",
    genero: "M",
    regioes: ["Todas as regiões de São Sebastião"],
  },
  {
    codigo: "8604485",
    titulo: "Oficial de Manutenção",
    vagas: 1,
    escolaridade: "Ensino Médio completo",
    experiencia: "06 meses",
    horario: "Diurno e noturno até 22h",
    atividades:
      "Conhecimento básico/técnico em elétrica, hidráulica, limpeza de piscina e manutenção geral. CNH B.",
    genero: "M",
    regioes: ["Costa Sul de São Sebastião"],
  },
  {
    codigo: "8637504",
    titulo: "Operador(a) de Caixa",
    vagas: 1,
    escolaridade: "Ensino Fundamental completo",
    experiencia: "06 meses",
    atividades:
      "Atender clientes, receber pagamentos, registrar compras, emitir NF, manter organização.",
    genero: "M/F",
    regioes: ["Todas as regiões de São Sebastião"],
    pcd: true,
  },
  {
    codigo: "8583906",
    titulo: "Operador de Resposta a Emergência",
    vagas: 1,
    escolaridade: "Ensino Fundamental completo",
    atividades:
      "Atender e operar equipamentos de resposta a emergência; controle de manutenção do porto e equipamentos. CNH D.",
    genero: "M",
    regioes: ["Todas as regiões de São Sebastião"],
  },
  {
    codigo: "8628995",
    titulo: "Pintor Industrial",
    vagas: 1,
    escolaridade: "Ensino Médio completo",
    experiencia: "06 meses",
    atividades:
      "Preparar superfícies, calcular materiais, identificar e aplicar tintas, polir/retocar, secar superfícies e reparar equipamentos de pintura.",
    genero: "M",
    regioes: ["Todas as regiões de São Sebastião"],
  },
  {
    codigo: "8604540",
    titulo: "Pizzaiolo",
    vagas: 1,
    escolaridade: "Ensino Médio completo",
    experiencia: "06 meses",
    atividades:
      "Preparar pizzas conforme padrão; fornos à lenha/elétrico/gás; higiene e segurança alimentar; sugerir sabores.",
    genero: "M/F",
    regioes: ["Todas as regiões de São Sebastião"],
  },
  {
    codigo: "8619792",
    titulo: "Professor 25Hrs",
    vagas: 3,
    escolaridade: "Ensino Superior completo",
    experiencia: "03 meses",
    atividades: "Educação na primeira infância (Boiçucanga).",
    genero: "M/F",
    regioes: ["Costa Sul de São Sebastião"],
    pcd: true,
  },
  {
    codigo: "8596075",
    titulo: "Recepcionista",
    vagas: 1,
    escolaridade: "Ensino Médio completo",
    experiencia: "03 meses",
    atividades:
      "Check-in/check-out; reservas on-line e telefônicas; conferência de caixa e demais rotinas.",
    genero: "M",
    regioes: ["Região Central de São Sebastião", "Costa Norte de São Sebastião"],
  },
  {
    codigo: "8622181",
    titulo: "Recepcionista (Noturno)",
    vagas: 1,
    horario: "21:40h às 06h",
    atividades:
      "Recepcionar hóspedes; reservas; dar baixa em pagamentos; emitir nota fiscal.",
    genero: "M/F",
    regioes: ["Todas as regiões de São Sebastião"],
  },
  {
    codigo: "8622136",
    titulo: "Recepcionista de Hotel",
    vagas: 2,
    escolaridade: "Ensino Médio completo",
    experiencia: "06 meses",
    atividades:
      "Atendimento balcão, telefone e WhatsApp; check-in/out; reservas; contas a pagar e recebimentos.",
    genero: "M",
    regioes: ["Costa Sul de São Sebastião"],
  },
  {
    codigo: "8623323",
    titulo: "Vendedor",
    vagas: 1,
    experiencia: "03 meses na CTPS",
    atividades: "Vendas. CNH AB.",
    genero: "M",
    regioes: ["Região Central de São Sebastião"],
  },
  {
    codigo: "8642935",
    titulo: "Vendedor",
    vagas: 2,
    escolaridade: "Ensino Médio completo",
    experiencia: "06 meses",
    atividades: "Venda de móveis e decorações.",
    genero: "M",
    regioes: ["Costa Sul de São Sebastião"],
  },
  {
    codigo: "8607101",
    titulo: "Vendedor(a)",
    vagas: 1,
    escolaridade: "Ensino Médio completo",
    experiencia: "06 meses",
    atividades:
      "Atendimento ao cliente; vendas; emissão de pedidos; coordenação frente de loja; reposição; pacote office; disponibilidade para São Sebastião e Ilhabela aos sábados.",
    genero: "M/F",
    regioes: [
      "Região Central de São Sebastião",
      "Costa Norte de São Sebastião",
      "Ilhabela",
    ],
  },
  {
    codigo: "8607430",
    titulo: "Vendedor(a)",
    vagas: 8,
    escolaridade: "Ensino Médio completo",
    atividades:
      "Reposição e organização de mercadorias; retirada no estoque; montagem de vitrine; Excel/Word básico; metas.",
    genero: "M/F",
    regioes: ["Todas as regiões de São Sebastião"],
    pcd: true,
    temporario: true,
  },
  {
    codigo: "8611196",
    titulo: "Vendedor(a) (Ótica)",
    vagas: 1,
    escolaridade: "Ensino Médio completo",
    atividades:
      "Venda de produtos óticos; suporte à equipe; manutenção; pós-venda.",
    genero: "M/F",
    regioes: ["Todas as regiões de São Sebastião"],
  },
  {
    codigo: "8630736",
    titulo: "Vendedor(a) (Exclusiva PCD)",
    vagas: 2,
    escolaridade: "Ensino Médio completo",
    atividades: "Vaga exclusiva PCD. Necessário laudo médico.",
    genero: "M/F",
    regioes: [
      "Região Central de São Sebastião",
      "Costa Norte de São Sebastião",
    ],
    pcd: true,
  },
];

// =========================================================
// HELPERS
// =========================================================
function jobIconFor(title: string) {
  const t = title.toLowerCase();
  if (
    t.includes("garçom") ||
    t.includes("garçonete") ||
    t.includes("cozinha") ||
    t.includes("cozinheir") ||
    t.includes("pizzaiolo")
  )
    return Utensils;
  if (
    t.includes("vendedor") ||
    t.includes("atendente de loja") ||
    t.includes("balcão") ||
    t.includes("caixa")
  )
    return ShoppingCart;
  if (t.includes("pintor") || t.includes("pintura")) return Paintbrush;
  if (
    t.includes("manuten") ||
    t.includes("mecânico") ||
    t.includes("oficial")
  )
    return Wrench;
  if (t.includes("camareir") || t.includes("hotel")) return Bed;
  if (t.includes("recepcionista")) return Building2;
  if (t.includes("professor") || t.includes("infantil")) return School;
  if (t.includes("emergência")) return LifeBuoy;
  if (t.includes("cabeleireir")) return Scissors;
  return Briefcase;
}

const REGIOES = [
  "Região Central de São Sebastião",
  "Costa Norte de São Sebastião",
  "Costa Sul de São Sebastião",
  "Todas as regiões de São Sebastião",
  "Ilhabela",
];

// Marcação simples de competências por palavras-chave
const COMPETENCY_KEYWORDS: Record<string, string[]> = {
  "Atendimento ao cliente": ["atendimento", "cliente", "check-in", "check-out"],
  Vendas: ["venda", "vendas", "metas"],
  "Pacote Office": ["office", "excel", "word"],
  "Informática Básica": ["informát", "comput", "internet"],
  "Organização e Limpeza": ["limpez", "organiza", "higien"],
  "Manutenção Elétrica": ["elétric"],
  "Manutenção Hidráulica": ["hidrául"],
  Pintura: ["pintur"],
  Marcenaria: ["marcen"],
  Jardinagem: ["jardin"],
  "Cozinha/Manipulação": ["cozinh", "alimento", "pizz", "confeitar", "panifica"],
  "Hotelaria/Recepção": ["hósp", "reserv", "hotel"],
  "Cuidado Infantil": ["infânc", "crian"],
  "Mecânica": ["mecânic"],
  "Circuitos Elétricos": ["circuit"],
  "Gestão de Equipe": ["gerenci", "coorden"],
  "Resposta a Emergência": ["emerg"],
};

function extractCompetencies(text: string = ""): string[] {
  const found = new Set<string>();
  const lower = text.toLowerCase();
  Object.entries(COMPETENCY_KEYWORDS).forEach(([comp, kws]) => {
    if (kws.some((k) => lower.includes(k))) found.add(comp);
  });
  return Array.from(found);
}

function normalizeJob(job: any) {
  const competencias = new Set<string>(extractCompetencies(job.atividades));
  if (job.pcd) competencias.add("Inclusiva/PCD");
  if (job.escolaridade) competencias.add(job.escolaridade);
  if (job.experiencia) competencias.add(`Experiência: ${job.experiencia}`);
  return { ...job, competencias: Array.from(competencias) };
}

const JOBS = RAW_JOBS.map(normalizeJob);

// =========================================================
export default function JobBoardLitoral() {
  const [q, setQ] = useState("");
  const [regiao, setRegiao] = useState<string>("");
  const [filtroPCD, setFiltroPCD] = useState(false);
  const [filtroTemp, setFiltroTemp] = useState(false);
  const [turno, setTurno] = useState<string>("");
  const [temaEscuro, setTemaEscuro] = useState(true);
  const [openMap, setOpenMap] = useState(true);

  const lista = useMemo(() => {
    return JOBS.filter((j) => {
      const txt = (
        `${j.codigo} ${j.titulo} ${j.atividades ?? ""} ${j.escolaridade ?? ""} ${
          j.experiencia ?? ""
        } ${j.regioes?.join(" ") ?? ""}`
      ).toLowerCase();
      const okQ = q ? txt.includes(q.toLowerCase()) : true;
      const okReg = regiao ? j.regioes?.some((r: string) => r.includes(regiao)) : true;
      const okPCD = filtroPCD ? !!j.pcd : true;
      const okTemp = filtroTemp ? !!j.temporario : true;
      const okTurno = turno
        ? (j.horario || "").toLowerCase().includes(turno.toLowerCase())
        : true;
      return okQ && okReg && okPCD && okTemp && okTurno;
    }).sort((a, b) => a.titulo.localeCompare(b.titulo));
  }, [q, regiao, filtroPCD, filtroTemp, turno]);

  const totalVagas = useMemo(() => lista.reduce((s, j) => s + (j.vagas || 1), 0), [lista]);

  return (
    <div className={`${temaEscuro ? "dark" : ""}`}>
      <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-950 to-black text-slate-100 dark:text-slate-100">
        {/* Header */}
        <header className="sticky top-0 z-20 backdrop-blur bg-slate-900/70 border-b border-white/10">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center gap-3">
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2"
            >
              <img
                src={BRASAO_URL}
                alt="Brasão de São Sebastião"
                className="w-8 h-8 rounded-sm object-contain bg-white p-0.5"
              />
              <Target className="w-6 h-6" />
              <h1 className="text-xl md:text-2xl font-bold">Painel de Vagas — Litoral</h1>
            </motion.div>

            <div className="ml-auto flex items-center gap-2">
              <button
                onClick={() => setTemaEscuro((v) => !v)}
                className="rounded-2xl border border-white/10 px-3 py-2 text-sm hover:bg-white/5 flex items-center gap-2"
              >
                <SunMoon className="w-4 h-4" /> Tema
              </button>
            </div>
          </div>
        </header>

        {/* Filtros */}
        <section className="max-w-6xl mx-auto px-4 py-4">
          <div className="grid md:grid-cols-5 gap-3">
            <div className="md:col-span-2 flex items-center gap-2 rounded-2xl border border-white/10 px-3 py-2 bg-white/5">
              <Search className="w-5 h-5 shrink-0" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Buscar por cargo, código, palavra-chave..."
                className="bg-transparent focus:outline-none w-full placeholder:text-slate-400"
              />
            </div>

            <select
              value={regiao}
              onChange={(e) => setRegiao(e.target.value)}
              className="rounded-2xl border border-white/10 px-3 py-2 bg-white/5"
            >
              <option value="">Todas as regiões</option>
              {REGIOES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>

            <select
              value={turno}
              onChange={(e) => setTurno(e.target.value)}
              className="rounded-2xl border border-white/10 px-3 py-2 bg-white/5"
            >
              <option value="">Todos os turnos</option>
              <option>Diurno</option>
              <option>Noturno</option>
            </select>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setFiltroPCD((v) => !v)}
                className={`rounded-2xl border border-white/10 px-3 py-2 text-sm flex items-center gap-2 ${
                  filtroPCD ? "bg-emerald-500/20" : "bg-white/5"
                }`}
              >
                <Accessibility className="w-4 h-4" /> PCD
              </button>
              <button
                onClick={() => setFiltroTemp((v) => !v)}
                className={`rounded-2xl border border-white/10 px-3 py-2 text-sm flex items-center gap-2 ${
                  filtroTemp ? "bg-amber-500/20" : "bg-white/5"
                }`}
              >
                <Clock className="w-4 h-4" /> Temporário
              </button>
            </div>
          </div>

          <div className="mt-3 text-sm text-slate-300 flex items-center gap-3">
            <span className="inline-flex items-center gap-2">
              <Filter className="w-4 h-4" /> {lista.length} cargos
            </span>
            <span className="opacity-60">•</span>
            <span className="inline-flex items-center gap-2">
              <Users className="w-4 h-4" /> {totalVagas} vagas
            </span>
          </div>
        </section>

        {/* Mapa de Competências (colapsável) */}
        <section className="max-w-6xl mx-auto px-4">
          <button
            onClick={() => setOpenMap((v) => !v)}
            className="flex items-center gap-2 text-sm text-slate-300 hover:text-white"
          >
            <ChevronDown
              className={`w-4 h-4 transition-transform ${openMap ? "rotate-180" : ""}`}
            />
            Mapa de competências por cargo
          </button>
          <AnimatePresence initial={false}>
            {openMap && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-3 grid md:grid-cols-2 gap-3">
                  {lista.slice(0, 10).map((j) => {
                    const Icon = jobIconFor(j.titulo);
                    return (
                      <motion.div
                        key={j.codigo}
                        initial={{ y: 8, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="rounded-2xl border border-white/10 p-4 bg-white/5"
                      >
                        <div className="flex items-start gap-3">
                          <Icon className="w-5 h-5 mt-1" />
                          <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="font-semibold text-white">{j.titulo}</h3>
                              <span className="text-xs bg-white/10 rounded-full px-2 py-0.5">
                                #{j.codigo}
                              </span>
                            </div>
                            <div className="mt-2 flex flex-wrap gap-2">
                              {j.competencias?.slice(0, 6).map((c: string) => (
                                <span
                                  key={c}
                                  className="text-xs bg-emerald-500/15 border border-emerald-500/20 rounded-full px-2 py-0.5"
                                >
                                  {c}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Lista de Vagas */}
        <main className="max-w-6xl mx-auto px-4 py-6 grid md:grid-cols-2 gap-4">
          <AnimatePresence>
            {lista.map((j) => {
              const Icon = jobIconFor(j.titulo);
              return (
                <motion.article
                  key={j.codigo}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/60 to-slate-900/20 p-4 shadow-xl"
                >
                  <header className="flex items-start gap-3">
                    <div className="p-2 rounded-2xl bg-white/5 border border-white/10">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-semibold text-white">{j.titulo}</h3>
                        <span className="text-xs bg-white/10 rounded-full px-2 py-0.5">
                          #{j.codigo}
                        </span>
                        {j.pcd && (
                          <span className="text-xs inline-flex items-center gap-1 bg-indigo-500/20 border border-indigo-400/30 rounded-full px-2 py-0.5">
                            <Accessibility className="w-3 h-3" /> PCD
                          </span>
                        )}
                        {j.temporario && (
                          <span className="text-xs inline-flex items-center gap-1 bg-amber-500/20 border border-amber-400/30 rounded-full px-2 py-0.5">
                            <Clock className="w-3 h-3" /> Temporário{" "}
                            {j.periodo ? `(${j.periodo})` : ""}
                          </span>
                        )}
                      </div>
                      <div className="mt-1 text-sm text-slate-300 flex flex-wrap gap-3">
                        {j.horario && (
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-4 h-4" /> {j.horario}
                          </span>
                        )}
                        {j.escolaridade && (
                          <span className="inline-flex items-center gap-1">
                            <GraduationCap className="w-4 h-4" /> {j.escolaridade}
                          </span>
                        )}
                        {j.experiencia && (
                          <span className="inline-flex items-center gap-1">
                            <BadgeCheck className="w-4 h-4" /> {j.experiencia} de exp.
                          </span>
                        )}
                        {j.cnh && (
                          <span className="inline-flex items-center gap-1">
                            <Shield className="w-4 h-4" /> CNH {j.cnh}
                          </span>
                        )}
                      </div>
                    </div>
                  </header>

                  <div className="mt-3 text-sm text-slate-200/90 leading-relaxed">
                    {j.atividades ? (
                      <ul className="list-disc ml-6 space-y-1">
                        {j.atividades
                          .split(/;|\.|,/)
                          .filter(Boolean)
                          .slice(0, 6)
                          .map((it: string, i: number) => (
                            <li key={i}>{it.trim()}</li>
                          ))}
                      </ul>
                    ) : (
                      <p>Atividades conforme demanda do cargo.</p>
                    )}
                    {j.observacoes && (
                      <p className="mt-2 text-slate-300/90">
                        <strong>Obs.:</strong> {j.observacoes}
                      </p>
                    )}
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {j.competencias?.map((c: string) => (
                      <span
                        key={c}
                        className="text-xs bg-white/5 border border-white/10 rounded-full px-2 py-0.5"
                      >
                        {c}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-slate-300">
                    <MapPin className="w-4 h-4" /> {j.regioes?.join(" • ")}
                  </div>

                  <footer className="mt-4 flex flex-wrap gap-2">
                    <button
                      onClick={() => navigator.clipboard.writeText(j.codigo)}
                      className="rounded-2xl border border-white/10 px-3 py-2 text-sm bg-white/5 hover:bg-white/10 inline-flex items-center gap-2"
                      title="Copiar código da vaga"
                    >
                      <Copy className="w-4 h-4" /> Copiar código
                    </button>
                    <a
                      href={FORM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-2xl border border-emerald-500/40 px-3 py-2 text-sm bg-emerald-500/20 hover:bg-emerald-500/30 inline-flex items-center gap-2"
                    >
                      Enviar currículo
                    </a>
                  </footer>
                </motion.article>
              );
            })}
          </AnimatePresence>

          {lista.length === 0 && (
            <div className="col-span-full text-center text-slate-300 py-10">
              Nenhuma vaga encontrada. Ajuste os filtros.
            </div>
          )}
        </main>

        {/* Rodapé */}
        <footer className="border-t border-white/10 py-6">
          <div className="max-w-6xl mx-auto px-4 text-sm text-slate-400 flex flex-wrap items-center gap-3 justify-between">
            <div>
              Banco de vagas da região do Litoral Norte — São Sebastião & Ilhabela. Atualizado manualmente.
            </div>
            <div className="opacity-80">Feito com ❤ por Baruc & Elaine</div>
          </div>
        </footer>
      </div>
    </div>
  );
}
