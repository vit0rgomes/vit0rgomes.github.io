import type { LocalizedText } from './profile';

export type ProjectCategory = 'ai' | 'data' | 'engineering';

export type DiagramType =
  | 'delivery-agent'
  | 'mrs-automation'
  | 'rag-local'
  | 'lei-do-bem'
  | 'uber-case'
  | 'game-persona'
  | 'k8s-r'
  | 'cars';

export interface ProjectLink {
  label: LocalizedText;
  url: string;
}

export interface ProjectItem {
  slug: string;
  featured: boolean;
  category: ProjectCategory;
  year: string;
  context: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  problem: LocalizedText;
  approach: LocalizedText[];
  codeSnippet?: {
    label: LocalizedText;
    language: string;
    content: string;
  };
  outcomes: LocalizedText[];
  stack: string[];
  links: ProjectLink[];
  diagramType: DiagramType;
}

export const CATEGORY_LABELS: Record<ProjectCategory | 'all', LocalizedText> = {
  all: { pt: 'Todos', en: 'All' },
  ai: { pt: 'IA & LLMs', en: 'AI & LLMs' },
  data: { pt: 'Dados & BI', en: 'Data & BI' },
  engineering: { pt: 'Engenharia & Pesquisa', en: 'Engineering & Research' },
};

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'delivery-agent-recommender',
    featured: true,
    category: 'ai',
    year: '2026',
    context: { pt: 'IA Aplicada', en: 'Applied AI' },
    title: {
      pt: 'Delivery Agent Recommender',
      en: 'Delivery Agent Recommender',
    },
    summary: {
      pt: 'Arquitetura híbrida que combina extração estruturada via LLM com filtros determinísticos de segurança alimentar para restrições severas.',
      en: 'Hybrid architecture combining structured LLM intent extraction with deterministic food-safety filters for severe dietary restrictions.',
    },
    problem: {
      pt: 'Recomendadores puramente probabilísticos podem sugerir pratos com risco de contaminação cruzada ou alérgenos ocultos na lista de ingredientes — um risco inaceitável para pessoas celíacas ou com alergias anafiláticas.',
      en: 'Purely probabilistic recommenders can suggest dishes carrying cross-contamination risk or hidden allergens inside ingredient lists — an unacceptable failure for celiac or anaphylactic users.',
    },
    approach: [
      {
        pt: 'Separação explícita em dois estágios: compreensão semântica em linguagem natural usando LLM com saídas estruturadas (Pydantic) e validação determinística antes de qualquer ranqueamento.',
        en: 'Explicit two-stage split: natural-language intent parsing using structured LLM outputs (Pydantic) followed by deterministic safety filtering before any ranking step.',
      },
      {
        pt: 'Contrato rigoroso UserQueryIntent com few-shot prompting e guardrails protetores (na dúvida sobre um alérgeno, prioriza falso-positivo de segurança).',
        en: 'Strict UserQueryIntent contract with few-shot prompting and protective guardrails (whenever allergen ambiguity arises, defaults to safe exclusion).',
      },
      {
        pt: 'Trava anti-contaminação cruzada em safety_filter.py exigindo simultaneamente prato certificado livre de glúten e cozinha dedicada para perfis celíacos, além de checagem dupla em alérgenos declarados e ingredientes brutos.',
        en: 'Cross-contamination lock in safety_filter.py requiring both a certified gluten-free dish and a dedicated kitchen for celiac profiles, plus dual scanning across declared allergens and raw ingredient strings.',
      },
      {
        pt: 'Filtros logísticos e operacionais garantindo restaurantes abertos, estoque disponível e respeito a orçamento máximo e tempo limite de entrega.',
        en: 'Operational and logistics filters ensuring open restaurants, in-stock items, and compliance with maximum budget and delivery time ceilings.',
      },
    ],
    codeSnippet: {
      label: {
        pt: 'Saída estruturada esperada (UserQueryIntent)',
        en: 'Expected structured output (UserQueryIntent)',
      },
      language: 'json',
      content: `{
  "raw_query": "Sou celíaco severo e tenho alergia a amendoim. Quero uma pizza até 65 reais em 40 min.",
  "semantic_term": "pizza artesanal",
  "detected_profile": "celiac",
  "allergies_to_avoid": ["amendoim", "pasta de amendoim"],
  "max_price": 65.0,
  "max_delivery_time_min": 40,
  "preferred_cuisine": "italiana"
}`,
    },
    outcomes: [
      {
        pt: 'Isolamento confiável entre interpretação semântica (flexível) e regras médicas/logísticas (rígidas e auditáveis).',
        en: 'Reliable isolation between flexible semantic interpretation and rigid, auditable medical and logistics constraints.',
      },
      {
        pt: 'Eliminação determinística de candidatos inseguros ou fora de SLA antes da recomendação final.',
        en: 'Deterministic removal of unsafe or out-of-SLA candidates before final recommendation ranking.',
      },
    ],
    stack: ['Python', 'Pydantic', 'LLMs', 'Structured Outputs', 'Few-Shot Prompting'],
    links: [
      {
        label: { pt: 'Ver repositório no GitHub', en: 'View repository on GitHub' },
        url: 'https://github.com/vit0rgomes/delivery-agent-recommender',
      },
    ],
    diagramType: 'delivery-agent',
  },
  {
    slug: 'agentes-ia-automacoes-mrs',
    featured: true,
    category: 'ai',
    year: '2026',
    context: { pt: 'MRS Logística · Produção', en: 'MRS Logística · Production' },
    title: {
      pt: 'Agentes de IA & Automações Corporativas',
      en: 'Corporate AI Agents & Workflow Automations',
    },
    summary: {
      pt: 'Agente generativo integrado ao SharePoint, automação de fluxos operacionais com Power Automate e SQL, e painéis executivos em Power BI.',
      en: 'Generative AI agent grounded on SharePoint, automated operational flows with Power Automate and SQL, and executive Power BI dashboards.',
    },
    problem: {
      pt: 'Documentos técnicos, editais e regras de negócio estavam espalhados em múltiplas pastas do SharePoint, enquanto atualizações de status de projetos exigiam consolidação manual repetitiva em planilhas.',
      en: 'Technical documentation, guidelines, and business rules lived scattered across SharePoint libraries, while project status tracking relied on repetitive manual spreadsheet updates.',
    },
    approach: [
      {
        pt: 'Construção de agente corporativo em Copilot Studio conectado às bases internas do SharePoint, com instruções de sistema voltadas a grounding estrito e citação da fonte oficial.',
        en: 'Built a corporate Copilot Studio agent connected directly to SharePoint repositories, guided by system instructions enforcing strict grounding and source citation.',
      },
      {
        pt: 'Padronização das respostas em formato objetivo: resumo executivo, tópicos diretos e link para o documento de origem, respeitando permissões corporativas.',
        en: 'Standardized outputs into concise executive summaries, bullet points, and direct source links while respecting corporate access permissions.',
      },
      {
        pt: 'Orquestração de fluxos em Power Automate e consultas SQL para capturar insumos de diferentes áreas, disparar alertas de SLA e atualizar bases analíticas sem intervenção manual.',
        en: 'Automated end-to-end flows with Power Automate and SQL queries to collect cross-team inputs, trigger SLA alerts, and refresh analytical datasets automatically.',
      },
      {
        pt: 'Modelagem de dashboards em Power BI (Star Schema + DAX) para acompanhamento contínuo de portfólio, orçamento e indicadores de inovação.',
        en: 'Modeled Power BI executive dashboards (Star Schema + DAX) tracking project portfolio progress, budgets, and innovation KPIs.',
      },
    ],
    outcomes: [
      {
        pt: 'Redução estimada de ~70% no tempo operacional dedicado à consolidação manual e ao acompanhamento de rotinas administrativas.',
        en: 'Roughly 70% reduction in operational time spent on manual data consolidation and administrative tracking routines.',
      },
      {
        pt: 'Centralização dos indicadores da área em uma fonte única validada, encurtando a preparação de reuniões executivas de horas para minutos.',
        en: 'Centralized department indicators into a single validated source of truth, cutting executive meeting prep from hours to minutes.',
      },
    ],
    stack: ['Copilot Studio', 'SharePoint', 'Power Automate', 'Power BI', 'DAX', 'SQL'],
    links: [],
    diagramType: 'mrs-automation',
  },
  {
    slug: 'sistema-rag-local',
    featured: true,
    category: 'ai',
    year: '2025',
    context: { pt: 'Engenharia de IA', en: 'AI Engineering' },
    title: {
      pt: 'Sistema RAG Local com LangChain e Ollama',
      en: 'Local RAG System with LangChain & Ollama',
    },
    summary: {
      pt: 'Pipeline 100% local de consulta semântica sobre documentos PDF, unindo embeddings em ChromaDB e inferência via Ollama sem APIs pagas.',
      en: '100% local semantic question-answering pipeline over PDF documents using ChromaDB embeddings and Ollama inference with no paid APIs.',
    },
    problem: {
      pt: 'Consultar documentos extensos com modelos de linguagem em nuvem exige chaves de API, gera custos contínuos e expõe dados sensíveis fora da máquina local.',
      en: 'Querying long documents through cloud LLMs requires API keys, incurs ongoing usage costs, and sends potentially sensitive files outside the local machine.',
    },
    approach: [
      {
        pt: 'Ingestão e leitura automática de PDFs a partir da pasta base/, seguida de divisão em chunks de 2.000 caracteres com overlap para manter continuidade semântica.',
        en: 'Automated PDF ingestion from a local folder, chunked into 2,000-character segments with overlap to preserve semantic continuity across paragraphs.',
      },
      {
        pt: 'Geração de embeddings de 1.024 dimensões via mxbai-embed-large (Ollama) e persistência vetorial local em ChromaDB.',
        en: 'Generated 1,024-dimensional embeddings via mxbai-embed-large (Ollama) persisted locally inside ChromaDB.',
      },
      {
        pt: 'Inferência local com llama3.2 guiada por template explícito de grounding e faithfulness, exigindo resposta de recusa caso o trecho não esteja no contexto recuperado.',
        en: 'Local inference using llama3.2 guided by an explicit grounding and faithfulness template requiring refusal whenever evidence is absent from retrieved chunks.',
      },
    ],
    codeSnippet: {
      label: {
        pt: 'Template de prompt com regras de grounding',
        en: 'Prompt template with grounding rules',
      },
      language: 'text',
      content: `Responda à pergunta utilizando EXCLUSIVAMENTE os trechos de contexto abaixo.

REGRAS DE GROUNDING:
1. Se a resposta não estiver explicitamente no contexto, responda:
   "Não encontrei informações suficientes nos documentos fornecidos para responder a esta pergunta."
2. Não invente, não extrapole e não utilize conhecimento prévio.
3. Cite o documento ou seção correspondente quando disponível nos metadados.`,
    },
    outcomes: [
      {
        pt: 'Solução reproduzível e privada para busca documental sem custo por token ou dependência de rede externa.',
        en: 'Reproducible, private document retrieval workflow with zero token cost and no external network dependency.',
      },
      {
        pt: 'Melhora prática na precisão em português ao adotar mxbai-embed-large em vez de modelos de embedding menores.',
        en: 'Improved Portuguese technical retrieval quality after adopting mxbai-embed-large over smaller embedding models.',
      },
    ],
    stack: ['Python', 'LangChain', 'Ollama', 'ChromaDB', 'llama3.2', 'mxbai-embed-large'],
    links: [
      {
        label: { pt: 'Ver repositório no GitHub', en: 'View repository on GitHub' },
        url: 'https://github.com/vit0rgomes/rag-langchain-ollama',
      },
    ],
    diagramType: 'rag-local',
  },
  {
    slug: 'dashboard-lei-do-bem',
    featured: true,
    category: 'data',
    year: '2025',
    context: { pt: 'Business Intelligence', en: 'Business Intelligence' },
    title: {
      pt: 'Dashboard Lei do Bem (MCTI 2015–2021)',
      en: 'Lei do Bem Tax Incentives Dashboard',
    },
    summary: {
      pt: 'Análise ponta a ponta em Power BI sobre os dados abertos do MCTI, mapeando R$ 99,73 bilhões e mais de 77 mil projetos de PD&I no Brasil.',
      en: 'End-to-end Power BI analysis of open MCTI data mapping BRL 99.73B and over 77,000 R&D innovation projects across Brazil.',
    },
    problem: {
      pt: 'As bases públicas da Lei do Bem (Lei nº 11.196/2005) são extensas e dificultam responder rapidamente como o volume investido evoluiu no tempo e como se concentra entre regiões e setores econômicos.',
      en: 'Public records for Brazil’s Lei do Bem R&D tax incentive are large and make it difficult to track multi-year investment growth and regional or sector concentration.',
    },
    approach: [
      {
        pt: 'ETL e padronização cadastral via Power Query e Excel sobre os arquivos históricos abertos do Ministério da Ciência, Tecnologia e Inovação (2015–2021).',
        en: 'ETL and schema normalization in Power Query and Excel across historical open datasets from Brazil’s Ministry of Science, Technology and Innovation (2015–2021).',
      },
      {
        pt: 'Modelagem dimensional em Star Schema separando fato de investimentos/projetos e dimensões de Tempo, Localização Geográfica e CNAE.',
        en: 'Star Schema dimensional model separating investment/project facts from Time, Geography, and Economic Activity (CNAE) dimensions.',
      },
      {
        pt: 'Construção de medidas DAX para variação anual (YoY), ticket médio por projeto, acumulados históricos e participação regional.',
        en: 'Custom DAX measures calculating year-over-year growth, average investment per project, cumulative totals, and regional share.',
      },
    ],
    outcomes: [
      {
        pt: 'Mapeamento de R$ 99,73 bilhões investidos em mais de 77 mil projetos distribuídos por cerca de 13 mil códigos CNAE distintos.',
        en: 'Mapped BRL 99.73B invested across more than 77,000 projects spanning roughly 13,000 distinct CNAE activity codes.',
      },
      {
        pt: 'Identificação de forte maturação (investimentos em 2021 quase triplicaram frente a 2016) e alta concentração regional (71% no Sudeste).',
        en: 'Surfaced rapid adoption (2021 volume nearly tripled versus 2016) alongside strong geographic concentration (71% in Brazil’s Southeast).',
      },
    ],
    stack: ['Power BI', 'DAX', 'Power Query', 'Star Schema', 'Excel', 'SQL'],
    links: [],
    diagramType: 'lei-do-bem',
  },
  {
    slug: 'case-uber-oferta-demanda',
    featured: true,
    category: 'data',
    year: '2025',
    context: { pt: 'Data Analytics · Operações', en: 'Data Analytics · Operations' },
    title: {
      pt: 'Análise de Oferta e Demanda — Case Uber',
      en: 'Supply & Demand Analysis — Uber Case',
    },
    summary: {
      pt: 'Estudo exploratório em Python respondendo a 11 questões operacionais sobre corridas, demanda reprimida, turnos e alocação de motoristas.',
      en: 'Exploratory Python study answering 11 operational business questions on rides, unmet demand, shift planning, and driver allocation.',
    },
    problem: {
      pt: 'Em operações de mobilidade em tempo real, olhar médias simples ou janelas fixas de calendário mascara picos contínuos de demanda reprimida (Zeroes) que atravessam a meia-noite.',
      en: 'In real-time mobility operations, simple averages or fixed calendar windows obscure continuous unmet-demand spikes (Zeroes) that span across midnight.',
    },
    approach: [
      {
        pt: 'Tratamento de séries temporais horárias com imputação contextual (forward fill) preservando a continuidade operacional entre Eyeballs, Requests, Completed Trips, Unique Drivers e Zeroes.',
        en: 'Hourly time-series cleaning with forward-fill imputation preserving operational continuity across Eyeballs, Requests, Completed Trips, Unique Drivers, and Zeroes.',
      },
      {
        pt: 'Janelas deslizantes rolling(24h) e rolling(72h) para localizar janelas críticas de escassez de oferta, além de resampling em blocos de 8 horas para desenho de turnos.',
        en: 'Rolling 24h and 72h windows to detect chronic supply shortfalls, plus 8-hour resampling blocks to inform fixed driver shift schedules.',
      },
      {
        pt: 'Métrica de eficiência ponderada por volume — Σ(Trips² / Drivers) / ΣTrips — evitando distorções de horários com baixo fluxo, e análise defasada (.shift(-1) + regplot) entre demanda e entrada de motoristas.',
        en: 'Volume-weighted efficiency metric — Σ(Trips² / Drivers) / ΣTrips — avoiding low-volume distortions, paired with lagged regression analysis between demand spikes and driver supply.',
      },
    ],
    outcomes: [
      {
        pt: 'Identificação dos horários com maior razão Eyeballs / Unique Drivers para orientar alocação marginal de motoristas.',
        en: 'Pinpointed peak Eyeballs-to-Drivers hours to guide marginal driver allocation where impact is highest.',
      },
      {
        pt: 'Definição estatística das 04h00 como “fim de dia natural” — ponto de mínimo simultâneo entre oferta e demanda, ideal para janelas de manutenção e fechamento.',
        en: 'Statistically identified 04:00 as the “natural end of day” — simultaneous trough in supply and demand suited for maintenance and accounting cutoffs.',
      },
    ],
    stack: ['Python', 'Pandas', 'NumPy', 'Seaborn', 'Matplotlib', 'Jupyter'],
    links: [
      {
        label: { pt: 'Ver repositório no GitHub', en: 'View repository on GitHub' },
        url: 'https://github.com/vit0rgomes/data_analytics_uber_case',
      },
      {
        label: { pt: 'Abrir notebook no Colab', en: 'Open notebook in Colab' },
        url: 'https://colab.research.google.com/drive/1l4suomcE8cqO9uPWOBP316tAwlOTXFHm?usp=sharing',
      },
    ],
    diagramType: 'uber-case',
  },
  {
    slug: 'game-persona-ufjf',
    featured: false,
    category: 'engineering',
    year: '2024 – 2026',
    context: { pt: 'Iniciação Científica · UFJF', en: 'Research · UFJF' },
    title: {
      pt: 'Game Persona: Plataforma de Gamificação',
      en: 'Game Persona: Gamification Analytics Platform',
    },
    summary: {
      pt: 'Aplicação web e pipeline analítico em produção na UFJF para coleta de questionários e classificação automática de perfis Bartle e Hexad.',
      en: 'Production web and analytics platform at UFJF automating questionnaire collection and Bartle/Hexad gamification profile classification.',
    },
    problem: {
      pt: 'Pesquisadores precisavam aplicar formulários estáticos, exportar planilhas manualmente e calcular escores comportamentais de forma descentralizada, consumindo dias e gerando risco de erro.',
      en: 'Researchers relied on static forms, manual spreadsheet exports, and decentralized score calculations — taking days and introducing error risk.',
    },
    approach: [
      {
        pt: 'Interface web construída com Laravel e FilamentPHP para criação dinâmica de questionários e gestão de participantes.',
        en: 'Web interface built with Laravel and FilamentPHP for dynamic survey management and participant tracking.',
      },
      {
        pt: 'Modelagem relacional SQL com integridade referencial para suportar múltiplos modelos teóricos de gamificação, perguntas ponderadas e histórico de respostas.',
        en: 'Relational SQL schema with referential integrity supporting multiple gamification frameworks, weighted items, and response histories.',
      },
      {
        pt: 'Camada analítica em Python (Pandas / Scikit-learn) para pontuação, normalização e classificação automática dos perfis, com exportação em CSV, Excel e PDF.',
        en: 'Python analytics layer (Pandas / Scikit-learn) handling scoring, normalization, and automated profile classification with CSV, Excel, and PDF exports.',
      },
    ],
    outcomes: [
      {
        pt: 'Substituição completa da tabulação manual por um fluxo padronizado e reproduzível usado por pesquisadores.',
        en: 'Fully replaced manual tabulation with a standardized, reproducible pipeline used by researchers.',
      },
      {
        pt: 'Redução do tempo de processamento das amostras de dias para poucos segundos.',
        en: 'Cut sample scoring and processing turnaround from days to seconds.',
      },
    ],
    stack: ['SQL', 'Laravel', 'FilamentPHP', 'Python', 'Pandas', 'Scikit-learn'],
    links: [],
    diagramType: 'game-persona',
  },
  {
    slug: 'cluster-kubernetes-r',
    featured: false,
    category: 'engineering',
    year: '2025',
    context: { pt: 'Iniciação Científica · UFJF', en: 'Research · UFJF' },
    title: {
      pt: 'Computação Paralela em Nuvem com R e Kubernetes',
      en: 'Parallel Cloud Computing with R & Kubernetes',
    },
    summary: {
      pt: 'Arquitetura distribuída com Docker, Kubernetes e Helm Chart próprio para escalar simulações estatísticas em R com os pacotes future e mirai.',
      en: 'Distributed cloud architecture using Docker, Kubernetes, and a custom Helm chart to scale R statistical workloads with future and mirai.',
    },
    problem: {
      pt: 'Simulações estatísticas pesadas e modelos de Monte Carlo esgotam rapidamente a capacidade de máquinas locais e geram conflitos de dependências entre ambientes.',
      en: 'Heavy statistical simulations and Monte Carlo runs quickly bottleneck local workstations and suffer from dependency drift across machines.',
    },
    approach: [
      {
        pt: 'Empacotamento em imagem Docker customizada estendendo rocker/rstudio com bibliotecas de paralelismo e rede.',
        en: 'Packaged a custom Docker image extending rocker/rstudio with networking and parallel-computing dependencies.',
      },
      {
        pt: 'Criação de Helm Chart próprio (future-helm-chart-rnp) provisionando um pod scheduler (RStudio Server) e N pods workers escaláveis horizontalmente.',
        en: 'Authored a custom Helm chart (future-helm-chart-rnp) provisioning one scheduler pod (RStudio Server) and N horizontally scalable worker pods.',
      },
      {
        pt: 'Validação prática no cluster da RNP com suporte tanto a sessões interativas no navegador quanto a execução batch via kubectl exec.',
        en: 'Validated on the RNP research cloud cluster supporting both interactive browser sessions and headless batch runs via kubectl exec.',
      },
    ],
    codeSnippet: {
      label: {
        pt: 'Distribuição paralela nos pods workers (R · mirai)',
        en: 'Parallel dispatch across worker pods (R · mirai)',
      },
      language: 'r',
      content: `library(mirai)

url <- mirai::host_url(port = Sys.getenv("R_PARALLEL_PORT"))
mirai::daemons(url = url, dispatcher = FALSE)

n <- as.integer(mirai::status()$connections)
jobs <- lapply(seq_len(n), function(i) {
  mirai::mirai({
    list(node = Sys.info()[["nodename"]], sim = mean(rnorm(1e7)))
  })
})
results <- lapply(jobs, function(j) j[])`,
    },
    outcomes: [
      {
        pt: 'Escalabilidade horizontal sob demanda (kubectl scale) acelerando simulações estatísticas intensivas.',
        en: 'On-demand horizontal scaling (kubectl scale) accelerating compute-intensive statistical simulations.',
      },
      {
        pt: 'Reprodutibilidade completa de ambiente via Docker e manifestos YAML versionados.',
        en: 'Full environment reproducibility via Docker images and version-controlled YAML manifests.',
      },
    ],
    stack: ['R', 'Docker', 'Kubernetes', 'Helm', 'YAML', 'future / mirai'],
    links: [
      {
        label: { pt: 'Ver Helm Chart no GitHub', en: 'View Helm Chart on GitHub' },
        url: 'https://github.com/vit0rgomes/future-helm-chart-rnp',
      },
    ],
    diagramType: 'k8s-r',
  },
  {
    slug: 'sistemas-recomendacao-contexto',
    featured: false,
    category: 'data',
    year: '2024 – 2025',
    context: { pt: 'Iniciação Científica · UFJF', en: 'Research · UFJF' },
    title: {
      pt: 'Sistemas de Recomendação Sensíveis ao Contexto',
      en: 'Context-Aware Recommender Systems (CARS)',
    },
    summary: {
      pt: 'Estudo teórico e experimental sobre filtragem colaborativa, baseada em conteúdo e incorporação de contexto (Usuário × Item × Contexto).',
      en: 'Theoretical and experimental study on collaborative filtering, content-based methods, and contextual modeling (User × Item × Context).',
    },
    problem: {
      pt: 'Recomendadores clássicos operam apenas sobre a matriz bidimensional Usuário × Item, ignorando fatores decisivos como horário, localização, dispositivo ou objetivo momentâneo.',
      en: 'Classical recommenders rely solely on a 2D User × Item matrix, overlooking decisive context such as time of day, location, device, or immediate intent.',
    },
    approach: [
      {
        pt: 'Revisão sistemática de artigos sobre filtragem colaborativa (similaridade de cosseno, correlação de Pearson e fatoração de matrizes) e filtragem baseada em conteúdo.',
        en: 'Systematic review of collaborative filtering (cosine similarity, Pearson correlation, matrix factorization) and content-based approaches.',
      },
      {
        pt: 'Comparação estrutural dos três paradigmas de CARS: pré-filtragem contextual, pós-filtragem contextual e modelagem contextual direta.',
        en: 'Comparative analysis of the three CARS paradigms: contextual pre-filtering, post-filtering, and direct contextual modeling.',
      },
      {
        pt: 'Avaliação por métricas de erro e ranqueamento (RMSE, MAE e Precision@K) aliada à reflexão crítica sobre viés algorítmico e bolhas de filtro.',
        en: 'Evaluation with error and ranking metrics (RMSE, MAE, Precision@K) paired with critical review of algorithmic bias and filter bubbles.',
      },
    ],
    outcomes: [
      {
        pt: 'Base conceitual sólida aplicada diretamente depois em projetos práticos de recomendação com IA (como o Delivery Agent Recommender).',
        en: 'Solid conceptual foundation later applied directly inside practical AI recommendation systems (such as Delivery Agent Recommender).',
      },
      {
        pt: 'Documentação analítica equilibrando precisão preditiva e diversidade de recomendação.',
        en: 'Analytical synthesis balancing predictive accuracy against recommendation diversity.',
      },
    ],
    stack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Seaborn'],
    links: [],
    diagramType: 'cars',
  },
];

export const FEATURED_COUNT = PROJECTS.filter((p) => p.featured).length;
