export const pages = {
 "ai-consulting":["Conseil IA","AI Consulting","Identifiez les usages prioritaires et évaluez leur faisabilité à partir de vos processus.","Identify priority use cases and assess feasibility against your workflows."],
 automation:["Automatisation intelligente","Intelligent Automation","Reliez vos outils pour réduire les ressaisies et conservez des points de contrôle humains.","Connect your tools to reduce manual data entry and retain human checkpoints."],
 engineering:["Ingénierie digitale","Digital Engineering","Concevez des applications métier et des intégrations maintenables avec Java, Spring Boot et le cloud.","Build maintainable business applications and integrations with Java, Spring Boot and cloud services."],
 cloud:["Architecture Cloud et IA","Cloud & AI Architecture","Choisissez une architecture AWS adaptée à vos données et à votre budget.","Choose an AWS architecture that fits your data and budget."],
 agents:["Agents IA","AI Agents","Déployez des assistants appuyés sur vos sources approuvées avec une revue par votre équipe.","Deploy assistants grounded in approved sources and reviewed by your team."],
 consulting:["Cabinets de conseil","Consulting firms","Pour les cabinets de 10 à 50 collaborateurs, transformez vos notes et briefs en propositions commerciales structurées.","For firms with 10 to 50 employees, turn notes and briefs into structured commercial proposals."],
 sme:["PME","SMEs","Priorisez les tâches répétitives et lancez un premier pilote sur un périmètre mesurable.","Prioritize repetitive tasks and launch an initial pilot with measurable scope."],
 it:["ESN","IT services firms","Structurez la qualification et la rédaction de vos réponses commerciales à partir de vos référentiels.","Structure qualification and bid preparation around your reference materials."],
 privacy:["Confidentialité","Privacy","Les informations du formulaire servent à traiter votre demande. Évitez les données clients et les informations sensibles.","Form information is used to respond to your inquiry. Avoid customer data and sensitive information."],
 legal:["Mentions légales","Legal notice","Informations sur l’éditeur et l’hébergement.","Information about the publisher and hosting."]
} as const;
export const services=["ai-consulting","automation","engineering","cloud","agents"] as const;
export const sectors=["consulting","sme","it"] as const;
export const languages=["fr","en"] as const;
export type Lang=(typeof languages)[number];
export type Slug=keyof typeof pages;
export function origin(){const url=process.env.SITE_URL || (process.env.VERCEL_URL&&"https://"+process.env.VERCEL_URL);return url?new URL(url):null;}
export function localized(slug=""){return {fr:"/fr"+slug,en:"/en"+slug};}
