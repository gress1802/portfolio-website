export type ProjectId =
  | 'ai-platform'
  | 'floor-plan-ai'
  | 'servicenow-chatbot'
  | 'copilot-search'
  | 'sales-copilot';

export interface Project {
  id: ProjectId;
  title: string;
  outcome: string;
  technologies: string[];
  date: string;
  highlights: string[];
  artifactLabel: string;
  artifactSubLabel: string;
}

export const projects: Project[] = [
  {
    id: 'ai-platform',
    title: 'Enterprise Azure AI Platform',
    outcome: 'Enterprise LLM/ML platform on Azure supporting six-figure annual spend across Johnson Controls.',
    technologies: ['Microsoft Foundry', 'Terraform', 'API Management', 'Private Networking'],
    date: '2024 – 2025',
    highlights: [
      'Built Terraform modules and Azure DevOps pipelines for automated deployments across dev, QA, and production, spanning Azure ML, Functions, Container Apps, Redis Cache, Event Hub (Kafka), AI Search, and Azure OpenAI.',
      'Implemented secure private networking — VNets, subnets, NSGs, ASGs, route tables, Imperva WAF, and SSL — to support production-grade AI deployments.',
      'Developed a Terraform-deployed Azure API Management layer for load balancing, request logging, and cost analytics across Microsoft Foundry and self-hosted Hugging Face models.',
    ],
    artifactLabel: 'Enterprise AI Platform',
    artifactSubLabel: 'Azure • Terraform • APIM',
  },
  {
    id: 'floor-plan-ai',
    title: 'AI-Driven Floor Plan Analysis',
    outcome: 'Computer vision pipeline for high-accuracy symbol detection on architectural floor plans.',
    technologies: ['YOLOE', 'DINOv2', 'GPT-4.1 nano', 'Computer Vision'],
    date: '2025',
    highlights: [
      'Used YOLOE for high-recall symbol detection across architectural floor plans.',
      'Applied DINOv2 embeddings for zero-shot classification of detected symbols without task-specific training.',
      'Validated results with GPT-4.1 nano as a final accuracy check before delivering structured output.',
    ],
    artifactLabel: 'Floor Plan Analysis',
    artifactSubLabel: 'Computer Vision • YOLOE • DINOv2',
  },
  {
    id: 'servicenow-chatbot',
    title: 'ServiceNow AI Support Chatbot',
    outcome: 'Conversational assistant that routes employees to the right IT service instantly.',
    technologies: ['Function Apps', 'Azure AI Search (Foundry IQ)', 'Microsoft Foundry', 'Microsoft Agent Framework'],
    date: '2025',
    highlights: [
      'Built a documentation-grounded chatbot using Azure AI Search and Microsoft Foundry LLMs for accurate, up-to-date answers.',
      'Orchestrated retrieval and response generation with the Microsoft Agent Framework on top of Azure Functions.',
      'Directs users to relevant IT services, reducing manual ticket triage.',
    ],
    artifactLabel: 'ServiceNow Chatbot',
    artifactSubLabel: 'Microsoft Foundry • Agent Framework',
  },
  {
    id: 'copilot-search',
    title: 'Microsoft 365 Copilot Search Extension',
    outcome: 'Unified enterprise search surfaced directly inside Teams via Copilot.',
    technologies: ['TypeScript', 'Coveo', 'Snowflake', 'Salesforce', 'Azure Bot SDK'],
    date: '2024',
    highlights: [
      'Built a Microsoft 365 Copilot Search extension integrated with Coveo and Snowflake, indexed on Salesforce data.',
      'Implemented with the Azure Bot SDK and integrated with a Sales Gen AI product assistant through Teams Handoff.',
      'Gave sales teams one unified, conversational entry point into enterprise knowledge.',
    ],
    artifactLabel: 'Copilot Search',
    artifactSubLabel: 'Coveo • Snowflake • Teams',
  },
  {
    id: 'sales-copilot',
    title: 'Sales RAG Copilot',
    outcome: 'GenAI assistant that cut sales rep document search time by ~15% and secured $250K in pilot funding.',
    technologies: ['Azure OpenAI (GPT-4o)', 'Azure AI Search', 'Prompt Flow', 'Document Intelligence'],
    date: '2024',
    highlights: [
      'Built a RAG-based sales copilot using Azure OpenAI (GPT-4o), Azure AI Search, Azure ML Prompt Flow, and Azure Document Intelligence.',
      'Reduced sales reps’ document search time by an estimated 15% by surfacing answers directly in their workflow.',
      'Presented the project to the CIO, CTO, and CEO of Johnson Controls, securing $250,000 in funding to advance from POC to Pilot.',
    ],
    artifactLabel: 'Sales RAG Copilot',
    artifactSubLabel: 'RAG • GPT-4o • Prompt Flow',
  },
];

export interface SkillCategory {
  category: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: 'AI & ML',
    skills: [
      'Microsoft Foundry',
      'Microsoft Agent Framework',
      'RAG',
      'Model Context Protocol',
      'Content Understanding (Document Intelligence)',
      'Computer Vision',
      'NLP',
    ],
  },
  {
    category: 'Cloud & Infrastructure',
    skills: [
      'Azure',
      'Terraform',
      'Bicep',
      'Azure DevOps',
      'GitHub Actions',
      'Container Apps',
      'Azure Functions',
      'API Management',
      'Virtual Networking',
    ],
  },
  {
    category: 'Languages & Frameworks',
    skills: ['Python', 'TypeScript', 'JavaScript', '.NET', 'C#', 'React', 'Next.js'],
  },
  {
    category: 'Data & Platform',
    skills: ['Cosmos DB', 'Redis', 'Event Hub (Kafka)', 'Snowflake', 'Power BI', 'SQL'],
  },
];

export interface Certification {
  name: string;
  issuer: string;
  issued: string;
}

export const certifications: Certification[] = [
  { name: 'Azure Solutions Architect Expert', issuer: 'Microsoft', issued: '' },
  { name: 'Azure Developer Associate', issuer: 'Microsoft', issued: '' },
  { name: 'Azure Administrator Associate', issuer: 'Microsoft', issued: '' },
  { name: 'Azure AI Engineer Associate', issuer: 'Microsoft', issued: '' },
];

export interface WorkExperience {
  title: string;
  company: string;
  location: string | string[];
  date: string;
  focus?: string;
  responsibilities: string[];
  icon: 'ai-cloud' | 'copilot' | 'data' | 'people';
}

export const workExperience: WorkExperience[] = [
  {
    title: 'Senior Forward Deployed AI Engineer',
    company: 'Lean TECHniques',
    location: ['Milwaukee, WI (Remote)'],
    date: 'July 2026 – Present',
    focus: 'Current focus: working with a range of customers on secure AI/ML solutions built on Azure.',
    icon: 'ai-cloud',
    responsibilities: [
      'Consult with customers on secure AI/ML solutions, specializing in Azure’s more complex offerings.',
      'Work across Microsoft Foundry, ML Workspace, Functions, App Services, Container Apps, Cosmos DB, Cognitive Services, AI Search, and API Management, with private applications secured through virtual networking.',
    ],
  },
  {
    title: 'AI Engineer II',
    company: 'Lean TECHniques',
    location: ['Milwaukee, WI (Remote)'],
    date: 'July 2025 – July 2026',
    icon: 'ai-cloud',
    responsibilities: [
      'Consulted with clients on secure AI/ML solutions specializing in Azure’s complex offerings, including Microsoft Foundry, ML Workspace, Functions, App Services, Container Apps, and Cosmos DB.',
      'Designed and implemented private applications through virtual networking, Content Understanding (Document Intelligence) and other Cognitive Services, Azure AI Search, and Azure API Management.',
      'Worked with the Model Context Protocol and .NET across client engagements to deliver production-ready AI platforms.',
    ],
  },
  {
    title: 'Data Scientist',
    company: 'Johnson Controls',
    location: ['Milwaukee, WI (Hybrid)'],
    date: 'October 2024 – July 2025',
    focus: 'Designed and scaled Johnson Controls’ enterprise AI platform, supporting six-figure Azure spend.',
    icon: 'ai-cloud',
    responsibilities: [
      'Built Terraform modules and Azure DevOps pipelines for streamlined, automated deployments across dev, QA, and production environments, spanning Azure Machine Learning, Functions, Container Apps, Redis Cache, Event Hub (Kafka), AI Search, and Azure OpenAI.',
      'Implemented secure, optimized private networking within Azure — private endpoints, VNets, subnets, NSGs, ASGs, route tables, public DNS resolution, Imperva WAF, and SSL certificates — to support production AI deployments.',
      'Developed and maintained a Terraform-deployed Azure API Management solution for load balancing, request logging, and cost analytics across Azure OpenAI and self-hosted Hugging Face deployments.',
      'Delivered a ServiceNow chatbot (Azure Functions, AI Search, Azure OpenAI, Semantic Kernel) and an AI-driven floor plan analysis pipeline (YOLOE, DINOv2, GPT-4.1 nano).',
    ],
  },
  {
    title: 'Solutions Architect Intern',
    company: 'Johnson Controls',
    location: ['La Crosse, WI', 'Milwaukee, WI'],
    date: 'May 2024 – October 2024',
    icon: 'copilot',
    responsibilities: [
      'Played a key role in developing RAG applications using Azure OpenAI (GPT-4o), Azure AI Search, Azure ML Prompt Flow, and Azure Document Intelligence.',
      'Wrote Terraform IaC scripts to provision Azure cloud infrastructure and built GitHub Actions CI/CD pipelines, bringing multiple applications into enterprise compliance.',
      'Developed a Microsoft 365 Copilot Search extension integrated with Coveo and Snowflake, indexed on Salesforce, built with the Azure Bot SDK and Teams Handoff.',
      'Automated information extraction from purchase orders and delivery notes using Azure OpenAI and Azure Document Intelligence, reducing manual effort for warehouse workers.',
    ],
  },
  {
    title: 'Data Analyst Intern',
    company: 'Johnson Controls',
    location: 'Milwaukee, WI',
    date: 'May 2023 – May 2024',
    icon: 'data',
    responsibilities: [
      'Used Python NLP libraries to analyze Voice of Customer data; presented results to leadership, aiding allocation of 1/3 of total commercial funding for FY24.',
      'Developed a React Azure DevOps extension with a .NET 6 backend integrated with Qualtrics XM to create SAFe & Agile work items directly from user feedback.',
      'Built an LLM-driven summarization tool with GPT-3.5 Turbo and spaCy, displaying categorized results in Power BI dashboards.',
      'Created Google Analytics, Looker Studio, and Power BI dashboards, and architected a MuleSoft/Azure Functions pipeline moving leads from Azure Marketplace to Salesforce.',
    ],
  },
];

export interface EducationEntry {
  degree: string;
  school: string;
  date: string;
  detail?: string;
}

export const education: EducationEntry[] = [
  {
    degree: 'M.S., Machine Learning',
    school: 'Milwaukee School of Engineering',
    date: 'Jan 2025 – May 2027',
  },
  {
    degree: 'B.S., Computer Science',
    school: 'University of Wisconsin–La Crosse',
    date: '2021 – Dec 2024',
    detail: 'GPA 3.7 · Club Volleyball (Treasurer/Captain)',
  },
];

export const contact = {
  github: 'https://github.com/gress1802',
  linkedin: 'https://www.linkedin.com/in/joseph-gress/',
  email: 'jgress1802@gmail.com',
  title: 'Senior Forward Deployed AI Engineer @ Lean TECHniques',
  location: 'New Berlin, Wisconsin',
};
