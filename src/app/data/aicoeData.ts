export interface AICoECaseStudy {
  challenge: string;
  designProcess: string;
  users: string[];
  outcomes: string[];
}

export const aicoeData: Record<string, AICoECaseStudy> = {
  '14': {
    challenge: 'AI solutions were scattered across teams, making discovery, evaluation, and reuse difficult for business users and solution architects.',
    designProcess: 'Design Thinking → User Research → Information Architecture → Wireframing → UI Design → Usability Reviews → Iteration',
    users: ['Business Leaders', 'Solution Architects', 'AI Consultants', 'Sales Teams'],
    outcomes: ['Reduced AI solution discovery time by 65%', 'Improved navigation through structured categorization', 'Increased internal reuse of AI assets by 20%', 'Accelerated client solution discovery'],
  },
  '15': {
    challenge: 'Employees spent significant time searching documents, writing repetitive content, and switching between AI tools.',
    designProcess: 'Empathize → Define → Ideate → Prototype → Test → Iterate',
    users: ['Enterprise Employees', 'Consultants', 'Sales Teams', 'Delivery Teams'],
    outcomes: ['Reduced information search time by 60%', 'Increased productivity through AI-assisted workflows', 'Improved content generation consistency', 'Faster knowledge access'],
  },
  '16': {
    challenge: 'Managing multiple LLM providers created integration complexity, inconsistent experiences, and higher operational costs.',
    designProcess: 'Research → Journey Mapping → Dashboard Design → Prototype → Stakeholder Validation',
    users: ['AI Developers', 'Platform Engineers', 'Enterprise Architects'],
    outcomes: ['Simplified multi-model management', 'Reduced integration effort', 'Improved model selection efficiency', 'Lower operational complexity'],
  },
  '17': {
    challenge: 'Developers relied on multiple disconnected platforms for model evaluation and experimentation.',
    designProcess: 'Discovery → IA → Wireframes → High-Fidelity UI → Testing',
    users: ['AI Engineers', 'Developers', 'Data Scientists'],
    outcomes: ['Reduced model evaluation time', 'Increased experimentation efficiency', 'Improved model discoverability', 'Enhanced developer productivity'],
  },
  '18': {
    challenge: 'Building AI agent ecosystems required extensive technical expertise and fragmented tooling.',
    designProcess: 'Research → User Journey → Workflow Design → Prototyping → Validation',
    users: ['AI Developers', 'Enterprise Architects', 'Product Teams'],
    outcomes: ['Reduced workflow creation effort', 'Improved agent discoverability', 'Faster AI solution deployment', 'Increased workflow reuse'],
  },
  '19': {
    challenge: 'Manual underwriting processes delayed decisions and required extensive document review.',
    designProcess: 'Stakeholder Research → Process Mapping → UX Design → Validation → Iteration',
    users: ['Underwriters', 'Insurance Analysts', 'Operations Teams'],
    outcomes: ['66% reduction in submission processing time', '90%+ extraction accuracy', '3× increase in processing capacity', 'Improved underwriting efficiency'],
  },
  '20': {
    challenge: 'Fine-tuning AI models required specialized infrastructure and ML expertise that most teams lacked.',
    designProcess: 'Research → Workflow Design → Prototyping → Testing',
    users: ['AI Engineers', 'ML Teams', 'Developers'],
    outcomes: ['Simplified model customization', 'Reduced onboarding complexity', 'Faster AI deployment cycles', 'Improved enterprise adoption'],
  },
  '21': {
    challenge: 'Users struggled to organize and reuse effective prompts across projects, leading to duplicated effort.',
    designProcess: 'Research → Information Architecture → UI Design → Testing',
    users: ['Prompt Engineers', 'AI Developers', 'Business Users'],
    outcomes: ['Improved prompt discoverability', 'Increased prompt reuse', 'Reduced prompt creation time', 'Enhanced experimentation'],
  },
  '22': {
    challenge: 'Users managed AI assets across disconnected tools and workflows, creating context switching and inefficiency.',
    designProcess: 'Design Thinking → Dashboard Design → Validation → Iteration',
    users: ['AI Teams', 'Product Managers', 'Enterprise Leaders'],
    outcomes: ['Unified AI management experience', 'Reduced context switching', 'Improved operational visibility', 'Faster decision-making'],
  },
  '23': {
    challenge: 'AI agents lacked persistent memory, resulting in repetitive and disconnected conversations across sessions.',
    designProcess: 'Research → Journey Mapping → Dashboard Design → Testing',
    users: ['AI Developers', 'Platform Engineers', 'Enterprise Teams'],
    outcomes: ['Improved contextual AI interactions', 'Reduced repetitive user inputs', 'Enhanced memory management', 'Better operational visibility'],
  },
  '24': {
    challenge: "Generic LLMs couldn't access enterprise knowledge, resulting in inaccurate or irrelevant responses.",
    designProcess: 'Discovery → Workflow Design → UI Design → Validation',
    users: ['AI Engineers', 'Knowledge Managers', 'Enterprise Employees'],
    outcomes: ['Improved response accuracy', 'Reduced document search effort', 'Faster enterprise knowledge retrieval', 'Simplified RAG deployment'],
  },
  '25': {
    challenge: 'Building enterprise AI applications required significant technical expertise, multiple tools, and lengthy development cycles.',
    designProcess: 'Design Thinking → User Flows → Wizard Design → Prototyping → Testing',
    users: ['Business Users', 'AI Developers', 'Product Managers', 'Enterprise Teams'],
    outcomes: ['Reduced application setup time by 70%', 'Simplified AI application creation through guided workflows', 'Accelerated enterprise AI adoption', 'Improved deployment consistency'],
  },
};
