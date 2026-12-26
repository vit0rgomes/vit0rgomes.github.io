export interface LocalizedText {
  pt: string;
  en: string;
}

export interface ExperienceItem {
  period: LocalizedText;
  role: LocalizedText;
  org: string;
  summary: LocalizedText;
}

export interface EducationItem {
  period: LocalizedText;
  degree: LocalizedText;
  institution: string;
  status: LocalizedText;
}

export interface SkillGroup {
  label: LocalizedText;
  items: string;
}

export interface CertificateItem {
  title: LocalizedText;
  issuer: string;
  institutionKey: 'google' | 'santander' | 'ufjf';
  date: LocalizedText;
  url?: string;
}

export const PROFILE = {
  fullName: 'Vitor Fernandes Gomes',
  shortName: 'Vitor Gomes',
  location: 'Juiz de Fora, MG · Brasil',
  email: 'vitorfg.gomes@gmail.com',
  linkedin: 'https://www.linkedin.com/in/vitor-fgomes',
  github: 'https://github.com/vit0rgomes',
  cvUrl: '/cv/Curriculo_Vitor_Dados.pdf',
  roleLine: {
    pt: 'Estagiário de Inovação e Dados na MRS Logística · Graduando em Ciência da Computação na UFJF',
    en: 'Innovation & Data Intern at MRS Logística · Computer Science Undergraduate at UFJF',
  },
  heroIntro: {
    pt: 'Trabalho na interseção entre análise de dados, automação e inteligência artificial aplicada — da modelagem em SQL e Python à construção de painéis executivos e agentes em produção.',
    en: 'I work at the intersection of data analytics, automation, and applied AI — from SQL and Python modeling to executive dashboards and production agents.',
  },
  aboutNote: {
    pt: 'Formado em Ciências Exatas pela UFJF e cursando Ciência da Computação, atuo tanto em problemas corporativos na MRS Logística quanto em projetos de iniciação científica envolvendo LLMs, sistemas de recomendação e computação distribuída.',
    en: 'Graduated in Exact Sciences at UFJF and currently pursuing Computer Science, I work across corporate challenges at MRS Logística and research projects spanning LLMs, recommender systems, and distributed computing.',
  },
} as const;

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: { pt: '05/2026 – Atual', en: '05/2026 – Present' },
    role: {
      pt: 'Estagiário de Inovação e Dados',
      en: 'Innovation & Data Intern',
    },
    org: 'MRS Logística S.A.',
    summary: {
      pt: 'Dashboards estratégicos em Power BI, coleta e tratamento de dados com SQL e Excel, automação de fluxos com Power Automate e desenvolvimento de agente corporativo em Copilot Studio integrado ao SharePoint.',
      en: 'Executive Power BI dashboards, SQL and Excel data pipelines, Power Automate workflow automation, and a corporate Copilot Studio AI agent integrated with SharePoint.',
    },
  },
  {
    period: { pt: '03/2025 – 12/2025', en: '03/2025 – 12/2025' },
    role: {
      pt: 'Iniciação Científica · R com Kubernetes',
      en: 'Undergraduate Research · R on Kubernetes',
    },
    org: 'Universidade Federal de Juiz de Fora (UFJF)',
    summary: {
      pt: 'Provisionamento de clusters Kubernetes e imagens Docker para execução paralela de cargas estatísticas em R usando Helm, manifestos YAML e os pacotes future e mirai.',
      en: 'Kubernetes cluster provisioning and Docker images for parallel statistical workloads in R using Helm charts, YAML manifests, and the future and mirai packages.',
    },
  },
  {
    period: { pt: '09/2024 – 01/2026', en: '09/2024 – 01/2026' },
    role: {
      pt: 'Iniciação Científica · Game Persona',
      en: 'Undergraduate Research · Game Persona',
    },
    org: 'Universidade Federal de Juiz de Fora (UFJF)',
    summary: {
      pt: 'Desenvolvimento completo de aplicação web e analítica para coleta de questionários, modelagem relacional SQL e classificação algorítmica de perfis de gamificação.',
      en: 'End-to-end web and analytics platform for questionnaire collection, relational SQL modeling, and algorithmic classification of gamification profiles.',
    },
  },
  {
    period: { pt: '09/2024 – 03/2025', en: '09/2024 – 03/2025' },
    role: {
      pt: 'Iniciação Científica · Sistemas de Recomendação',
      en: 'Undergraduate Research · Recommender Systems',
    },
    org: 'Universidade Federal de Juiz de Fora (UFJF)',
    summary: {
      pt: 'Investigação de algoritmos de filtragem colaborativa e baseada em conteúdo incorporando variáveis de contexto (CARS), avaliados com métricas de erro e ranqueamento.',
      en: 'Study of collaborative and content-based filtering methods incorporating contextual variables (CARS), evaluated with error and ranking metrics.',
    },
  },
  {
    period: { pt: '09/2023 – 03/2025', en: '09/2023 – 03/2025' },
    role: {
      pt: 'Monitoria Acadêmica · Algoritmos (C++)',
      en: 'Teaching Assistant · Algorithms (C++)',
    },
    org: 'Universidade Federal de Juiz de Fora (UFJF)',
    summary: {
      pt: 'Apoio didático a estudantes em lógica de programação, estruturas fundamentais e depuração de erros em C++.',
      en: 'Instructional support in programming logic, core data structures, and debugging workflows in C++.',
    },
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: { pt: '2023 – 2027 (prev.)', en: '2023 – 2027 (exp.)' },
    degree: {
      pt: 'Bacharelado em Ciência da Computação',
      en: 'B.Sc. in Computer Science',
    },
    institution: 'Universidade Federal de Juiz de Fora (UFJF)',
    status: { pt: 'Em andamento', en: 'In progress' },
  },
  {
    period: { pt: '2023 – 2025', en: '2023 – 2025' },
    degree: {
      pt: 'Bacharelado em Ciências Exatas',
      en: 'B.Sc. in Exact Sciences',
    },
    institution: 'Universidade Federal de Juiz de Fora (UFJF)',
    status: { pt: 'Concluído', en: 'Completed' },
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: { pt: 'Linguagens', en: 'Languages' },
    items: 'Python (Pandas, NumPy, Scikit-learn) · SQL · R · C++',
  },
  {
    label: { pt: 'BI & Dados', en: 'BI & Analytics' },
    items: 'Power BI · DAX · Star Schema · Power Query · Excel',
  },
  {
    label: { pt: 'IA & Automação', en: 'AI & Automation' },
    items: 'Copilot Studio · LangChain · Pydantic · Ollama · ChromaDB · Power Automate',
  },
  {
    label: { pt: 'Infraestrutura', en: 'Infrastructure' },
    items: 'Docker · Kubernetes · Helm · YAML · Git · GitHub',
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    title: {
      pt: 'Google Data Analytics Professional Certificate',
      en: 'Google Data Analytics Professional Certificate',
    },
    issuer: 'Google / Coursera',
    institutionKey: 'google',
    date: { pt: 'Em andamento', en: 'In progress' },
  },
  {
    title: {
      pt: 'Foundations: Data, Data, Everywhere',
      en: 'Foundations: Data, Data, Everywhere',
    },
    issuer: 'Google / Coursera',
    institutionKey: 'google',
    date: { pt: '02/2026', en: '02/2026' },
    url: 'https://drive.google.com/file/d/10LXnRL1K6GhEIoPrirJ5eeDOAjQZ65qC/view?usp=drive_link',
  },
  {
    title: {
      pt: 'Excel para Análise de Dados',
      en: 'Excel for Data Analytics',
    },
    issuer: 'Santander Open Academy',
    institutionKey: 'santander',
    date: { pt: '02/2026', en: '02/2026' },
    url: 'https://drive.google.com/file/d/1qGNKRc6anqODgcggx0ntFebkBnqlszDO/view?usp=drive_link',
  },
  {
    title: {
      pt: 'Análise de Dados com Power BI',
      en: 'Data Analytics with Power BI',
    },
    issuer: 'UFJF',
    institutionKey: 'ufjf',
    date: { pt: '11/2024', en: '11/2024' },
    url: 'https://drive.google.com/file/d/15-aCRliJVeH9FwLtvhG22L_uN5O0EUc2/view?usp=sharing',
  },
  {
    title: {
      pt: 'Análise Exploratória de Dados com Python',
      en: 'Exploratory Data Analysis with Python',
    },
    issuer: 'UFJF',
    institutionKey: 'ufjf',
    date: { pt: '11/2024', en: '11/2024' },
    url: 'https://drive.google.com/file/d/1qtGfnTnK3qtwCR9p6FwyjMU6-p2rKCxC/view?usp=sharing',
  },
  {
    title: {
      pt: 'Machine Learning Aplicado com Scikit-learn e NumPy',
      en: 'Applied Machine Learning with Scikit-learn & NumPy',
    },
    issuer: 'UFJF',
    institutionKey: 'ufjf',
    date: { pt: '11/2024', en: '11/2024' },
    url: 'https://drive.google.com/file/d/1J2SuDwXAmuWvFIcqb75qqaUHqSXHIdlC/view?usp=sharing',
  },
];
