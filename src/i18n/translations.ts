import type { Locale } from "./config";

interface Heading {
  tag: string;
  title: string;
  highlight: string;
}

export interface Translations {
  meta: { title: string; description: string };
  nav: {
    label: string;
    skip: string;
    openMenu: string;
    closeMenu: string;
    switchLanguage: string;
    about: string;
    experience: string;
    projects: string;
    certification: string;
    skills: string;
    contact: string;
  };
  hero: { role: string; description: string; projects: string; contact: string };
  about: Heading & {
    paragraphs: string[];
    factsTitle: string;
    facts: { key: string; value: string }[];
  };
  experience: Heading & {
    items: { company: string; role: string; period: string; points: string[] }[];
  };
  projects: Heading & {
    freelance: string;
    personal: string;
    technologies: string;
    items: { name: string; summary: string; points: string[]; tech: string[] }[];
    personalItems: { name: string; description: string }[];
  };
  certification: Heading & {
    name: string;
    issuer: string;
    issuedLabel: string;
    issued: string;
    expiresLabel: string;
    expires: string;
    verify: string;
  };
  skills: Heading & { groups: { name: string; items: string[] }[] };
  contact: Heading & { description: string; email: string };
  footer: { builtWith: string };
}

const projectTech = {
  monitorizze: [
    "React Native",
    "Expo",
    "TypeScript",
    "NestJS",
    "PostgreSQL",
    "Redis",
    "BullMQ",
    "Claude",
    "AWS",
    "Terraform",
  ],
  nexus: ["Next.js", "React", "NestJS", "Socket.IO", "Gemini", "React Flow", "WhatsApp", "Stripe"],
  wola: ["React", "Next.js", "NestJS", "Evolution API", "Baileys", "Instagram"],
  vitalink: ["OpenAI API", "Validic", "Twilio", "Stripe", "Docker", "Nginx"],
};

const frontendSkills = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Angular",
  "AngularJS",
  "React Native",
];
const backendSkills = ["Node.js", "NestJS", "Express", "PHP", "PostgreSQL", "Redis", "BullMQ"];
const aiSkills = [
  "Claude API",
  "Claude Agent SDK",
  "OpenAI API",
  "Google Gemini",
  "Tool calling",
  "Streaming",
];
const infrastructureSkills = [
  "REST",
  "Socket.IO",
  "AWS",
  "Terraform",
  "Docker",
  "Firebase",
  "GitHub Actions",
  "CI/CD",
];
const testingSkills = [
  "Jest",
  "Playwright",
  "Stripe",
  "WhatsApp Business API",
  "Instagram API",
];

export const translations: Record<Locale, Translations> = {
  en: {
    meta: {
      title: "Gabriel Linck | Software Engineer",
      description:
        "Software Engineer working across frontend, full stack and applied AI. Focused on React, Next.js and TypeScript. Anthropic-certified.",
    },
    nav: {
      label: "Main navigation",
      skip: "Skip to content",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      switchLanguage: "Ver em português",
      about: "About",
      experience: "Experience",
      projects: "Projects",
      certification: "Certification",
      skills: "Skills",
      contact: "Contact",
    },
    hero: {
      role: "Software Engineer | Frontend, Full Stack & Applied AI",
      description:
        "I build and improve enterprise applications and full-stack SaaS products with React, Next.js and TypeScript.",
      projects: "View projects",
      contact: "Get in touch",
    },
    about: {
      tag: "about",
      title: "Enterprise frontend, ",
      highlight: "full-stack products and AI",
      paragraphs: [
        "I have worked with microfrontends, performance optimization, integrations and software architecture across telecommunications, finance, insurance and sports.",
        "I am Anthropic-certified, with hands-on experience in AI agents, automation and language model integration.",
      ],
      factsTitle: "profile.json",
      facts: [
        { key: "location", value: "Brazil" },
        { key: "degree", value: "Systems Analysis and Development, UNINTER (2021)" },
        { key: "technical", value: "IT Technician, QI (2016)" },
        { key: "portuguese", value: "Native" },
        { key: "english", value: "Professional working proficiency" },
      ],
    },
    experience: {
      tag: "experience",
      title: "Professional ",
      highlight: "experience",
      items: [
        {
          company: "NTConsult",
          role: "Frontend Developer",
          period: "2026 – Present",
          points: [
            "Develop enterprise telecommunications applications using React, TypeScript and microfrontends, contributing to scalability, performance and modularity.",
            "Collaborate across teams on reusable component standards and architectural decisions.",
          ],
        },
        {
          company: "TELUS Digital",
          role: "Software Engineer",
          period: "2021 – 2025",
          points: [
            "Collaborated on improvements to the NBA live-streaming player, optimizing the interface, component rendering, video fetching and loading.",
            "Designed and implemented the architecture of a pet insurance platform integrated with CRM systems.",
            "Developed React and TypeScript applications for banking, agribusiness, insurance and sports, including financial and payment workflows.",
          ],
        },
        {
          company: "NTConsult",
          role: "Full Stack Developer",
          period: "2020 – 2021",
          points: [
            "Served as the primary developer of an internal ERP using AngularJS and Node.js, resolving production incidents, gathering requirements and mentoring junior developers.",
          ],
        },
        {
          company: "CPC Concursos",
          role: "PHP Developer",
          period: "2019 – 2020",
          points: [
            "Developed and maintained a government procurement platform, improving performance and stability.",
          ],
        },
      ],
    },
    projects: {
      tag: "projects",
      title: "Selected ",
      highlight: "projects",
      freelance: "Freelance projects",
      personal: "Personal projects",
      technologies: "Technologies",
      items: [
        {
          name: "Monitorizze",
          summary: "Personal finance with an AI assistant",
          points: [
            "Full-stack development of the mobile app and API, including a web dashboard and queue worker.",
            "Multimodal Claude assistant that logs expenses from text, audio, photos and PDFs, with SSE streaming, tool calling and rule-based handling of simple operations without model calls.",
            "Alerts and recurring tasks with BullMQ, calendar integrations, AWS/Terraform infrastructure, CI/CD and approximately 1,300 test cases.",
          ],
          tech: projectTech.monitorizze,
        },
        {
          name: "Nexus CRM",
          summary: "Sales and customer service SaaS",
          points: [
            "Modular NestJS API with 28 domain modules and approximately 500 REST endpoints; Next.js/React frontend with around 50 screens.",
            "Real-time Socket.IO chat and WhatsApp integrations (Meta WABA and Evolution API) in microservices; Gemini agents with function calling and conversation handoffs.",
            "Visual automation editor with React Flow, Kanban sales pipeline, Stripe subscriptions, Brazilian electronic service invoicing (NFS-e), privacy and access controls.",
          ],
          tech: projectTech.nexus,
        },
        {
          name: "Wola CRM",
          summary: "Multichannel customer service platform",
          points: [
            "Led full-stack development and original platform architecture using React, Next.js and NestJS.",
            "Integrated WhatsApp via Evolution API and Baileys, Instagram and customer service automation.",
          ],
          tech: projectTech.wola,
        },
        {
          name: "VitaLink Sistema",
          summary: "Healthcare management",
          points: [
            "Collaborated on electronic health records, vital signs history and PDF generation; consultation recording and transcription with clinical support via the OpenAI API.",
            "Validic integration, Twilio VoIP calls, Stripe digital wallet and multi-tenant architecture; maintained Docker/Nginx deployments and backups.",
          ],
          tech: projectTech.vitalink,
        },
      ],
      personalItems: [
        {
          name: "Eartrack",
          description:
            "Meeting assistant with real-time audio capture, transcription and contextual analysis by AI agents.",
        },
        {
          name: "Virtual AI agent company",
          description:
            "3D office environment for orchestrating specialized agents and workflows with human oversight.",
        },
        {
          name: "Volleyball tournament management",
          description: "Gamified application for competitions and community engagement.",
        },
      ],
    },
    certification: {
      tag: "certification",
      title: "Certified by ",
      highlight: "Anthropic",
      name: "Claude Certified Developer – Foundations",
      issuer: "Anthropic",
      issuedLabel: "Issued",
      issued: "Dec 3, 2026",
      expiresLabel: "Expires",
      expires: "Dec 3, 2027",
      verify: "Verify on Credly",
    },
    skills: {
      tag: "skills",
      title: "Technical ",
      highlight: "skills",
      groups: [
        { name: "Frontend", items: frontendSkills },
        { name: "Backend & Data", items: backendSkills },
        { name: "Applied AI", items: aiSkills },
        {
          name: "Architecture & Infrastructure",
          items: ["Microfrontends", "Microservices", ...infrastructureSkills],
        },
        { name: "Testing & Integrations", items: testingSkills },
      ],
    },
    contact: {
      tag: "contact",
      title: "Let's ",
      highlight: "talk",
      description: "Email and WhatsApp reach me directly. My code and career history are linked below.",
      email: "Send an email",
    },
    footer: { builtWith: "Built with Next.js" },
  },

  pt: {
    meta: {
      title: "Gabriel Linck | Engenheiro de Software",
      description:
        "Engenheiro de Software com atuação em frontend, full stack e IA aplicada. Foco em React, Next.js e TypeScript. Certificado pela Anthropic.",
    },
    nav: {
      label: "Navegação principal",
      skip: "Ir para o conteúdo",
      openMenu: "Abrir menu",
      closeMenu: "Fechar menu",
      switchLanguage: "View in English",
      about: "Sobre",
      experience: "Experiência",
      projects: "Projetos",
      certification: "Certificação",
      skills: "Competências",
      contact: "Contato",
    },
    hero: {
      role: "Engenheiro de Software | Frontend, Full Stack e IA Aplicada",
      description:
        "Atuo na evolução de aplicações corporativas e no desenvolvimento full stack de produtos SaaS com React, Next.js e TypeScript.",
      projects: "Ver projetos",
      contact: "Entrar em contato",
    },
    about: {
      tag: "sobre",
      title: "Frontend corporativo, ",
      highlight: "produtos full stack e IA",
      paragraphs: [
        "Tenho experiência com microfrontends, desempenho, integrações e arquitetura de software nos setores de telecomunicações, finanças, seguros e esportes.",
        "Sou certificado pela Anthropic, com experiência prática em agentes de IA, automação e integração de modelos de linguagem em produtos.",
      ],
      factsTitle: "perfil.json",
      facts: [
        { key: "local", value: "Brasil" },
        { key: "graduação", value: "Análise e Desenvolvimento de Sistemas, UNINTER (2021)" },
        { key: "técnico", value: "Tecnologia da Informação, QI (2016)" },
        { key: "português", value: "Nativo" },
        { key: "inglês", value: "Proficiência profissional" },
      ],
    },
    experience: {
      tag: "experiência",
      title: "Experiência ",
      highlight: "profissional",
      items: [
        {
          company: "NTConsult",
          role: "Desenvolvedor Frontend",
          period: "2026 – atual",
          points: [
            "Desenvolvimento de aplicações corporativas de telecomunicações com React, TypeScript e microfrontends, contribuindo para escalabilidade, desempenho e modularização.",
            "Colaboração entre equipes na padronização de componentes reutilizáveis e decisões de arquitetura.",
          ],
        },
        {
          company: "TELUS Digital",
          role: "Engenheiro de Software",
          period: "2021 – 2025",
          points: [
            "Colaboração na evolução do player de transmissão ao vivo de partidas da NBA, otimizando a interface, a renderização de componentes e a busca e o carregamento de vídeo.",
            "Definição e implementação da arquitetura de uma plataforma de seguros para pets integrada a CRM.",
            "Desenvolvimento de aplicações React e TypeScript para bancos, agronegócio, seguros e esportes, incluindo fluxos financeiros e de pagamento.",
          ],
        },
        {
          company: "NTConsult",
          role: "Desenvolvedor Full Stack",
          period: "2020 – 2021",
          points: [
            "Atuação como principal desenvolvedor de ERP interno em AngularJS e Node.js, resolução de incidentes em produção, levantamento de requisitos e mentoria de desenvolvedores juniores.",
          ],
        },
        {
          company: "CPC Concursos",
          role: "Desenvolvedor PHP",
          period: "2019 – 2020",
          points: [
            "Desenvolvimento e manutenção de plataforma de compras governamentais, com melhorias de desempenho e estabilidade.",
          ],
        },
      ],
    },
    projects: {
      tag: "projetos",
      title: "Projetos ",
      highlight: "selecionados",
      freelance: "Projetos freelancer",
      personal: "Projetos pessoais",
      technologies: "Tecnologias",
      items: [
        {
          name: "Monitorizze",
          summary: "Finanças pessoais com assistente de IA",
          points: [
            "Desenvolvimento full stack do aplicativo mobile e da API, com painel web e worker de filas.",
            "Assistente Claude multimodal para registrar gastos por texto, áudio, foto e PDF, com streaming SSE, tool calling e regras para operações simples sem uso de modelo.",
            "Motor de alertas e recorrências com BullMQ, integrações de calendário, infraestrutura AWS/Terraform, CI/CD e cerca de 1.300 casos de teste.",
          ],
          tech: projectTech.monitorizze,
        },
        {
          name: "Nexus CRM",
          summary: "SaaS de vendas e atendimento",
          points: [
            "API modular NestJS com 28 módulos de domínio e cerca de 500 endpoints REST; frontend Next.js/React com cerca de 50 telas.",
            "Chat em tempo real via Socket.IO e integrações WhatsApp (Meta WABA e Evolution API) em microsserviços; agentes Gemini com function calling e transferência de atendimento.",
            "Editor visual de automações com React Flow, funil Kanban, assinaturas Stripe, emissão de NFS-e e recursos de privacidade e controle de acesso.",
          ],
          tech: projectTech.nexus,
        },
        {
          name: "Wola CRM",
          summary: "Plataforma de atendimento multicanal",
          points: [
            "Responsável pelo desenvolvimento full stack e arquitetura original da plataforma, com React, Next.js e NestJS.",
            "Integrações com WhatsApp via Evolution API e Baileys, Instagram e automações de atendimento.",
          ],
          tech: projectTech.wola,
        },
        {
          name: "VitaLink Sistema",
          summary: "Gestão médica",
          points: [
            "Desenvolvimento em equipe de prontuário eletrônico, histórico de sinais vitais e geração de PDF; gravação e transcrição de consultas com apoio clínico via OpenAI API.",
            "Integração com Validic, chamadas VoIP via Twilio, carteira digital com Stripe e arquitetura multi-tenant; manutenção de deploy Docker/Nginx e backups.",
          ],
          tech: projectTech.vitalink,
        },
      ],
      personalItems: [
        {
          name: "Eartrack",
          description:
            "Assistente de reuniões com captura e transcrição de áudio em tempo real e análise contextual por agentes de IA.",
        },
        {
          name: "Empresa virtual de agentes",
          description:
            "Ambiente corporativo 3D para orquestração de agentes especializados e fluxos de trabalho com supervisão humana.",
        },
        {
          name: "Gestão de torneios de voleibol",
          description: "Aplicação gamificada para competições e engajamento da comunidade.",
        },
      ],
    },
    certification: {
      tag: "certificação",
      title: "Certificado pela ",
      highlight: "Anthropic",
      name: "Claude Certified Developer – Foundations",
      issuer: "Anthropic",
      issuedLabel: "Emissão",
      issued: "03/12/2026",
      expiresLabel: "Validade",
      expires: "03/12/2027",
      verify: "Validar no Credly",
    },
    skills: {
      tag: "competências",
      title: "Competências ",
      highlight: "técnicas",
      groups: [
        { name: "Frontend", items: frontendSkills },
        { name: "Backend e dados", items: backendSkills },
        { name: "IA aplicada", items: aiSkills },
        {
          name: "Arquitetura e infraestrutura",
          items: ["Microfrontends", "Microsserviços", ...infrastructureSkills],
        },
        { name: "Testes e integrações", items: testingSkills },
      ],
    },
    contact: {
      tag: "contato",
      title: "Vamos ",
      highlight: "conversar",
      description: "Email e WhatsApp chegam direto a mim. Meu código e minha trajetória estão nos links abaixo.",
      email: "Enviar email",
    },
    footer: { builtWith: "Construído com Next.js" },
  },
};
