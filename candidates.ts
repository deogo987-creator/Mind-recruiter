export interface WorkHistory {
  company: string;
  title: string;
  duration: string;
  durationMonths: number;
  industry: string;
  companySize: string;
  achievements: string[];
  responsibilities: string[];
}

export interface Education {
  institution: string;
  degree: string;
  field: string;
  tier: 'Tier 1' | 'Tier 2' | 'Tier 3';
  year: number;
}

export interface Skill {
  name: string;
  proficiency: 'Expert' | 'Advanced' | 'Intermediate' | 'Beginner';
  endorsements: number;
  durationYears: number;
  category: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: number;
}

export interface Language {
  language: string;
  proficiency: 'Native' | 'Fluent' | 'Professional' | 'Conversational';
}

export interface RedrobSignals {
  profileCompleteness: number;
  openToWork: boolean;
  recruiterResponseRate: number;
  avgResponseTimeHours: number;
  profileViews30d: number;
  recruiterSaves30d: number;
  searchAppearances30d: number;
  githubActivityScore: number;
  interviewCompletionRate: number;
  offerAcceptanceRate: number;
  endorsementsReceived: number;
  noticePeriodDays: number;
  salaryExpectation: string;
  relocationPreference: boolean;
  verifiedEmail: boolean;
  verifiedPhone: boolean;
  linkedinConnected: boolean;
  connectionCount: number;
}

export interface Candidate {
  id: string;
  name: string;
  avatar: string;
  headline: string;
  summary: string;
  currentTitle: string;
  currentCompany: string;
  companySize: string;
  industry: string;
  yearsOfExperience: number;
  location: string;
  workHistory: WorkHistory[];
  education: Education[];
  skills: Skill[];
  certifications: Certification[];
  languages: Language[];
  signals: RedrobSignals;
}

export const candidates: Candidate[] = [
  {
    id: 'c1',
    name: 'Priya Sharma',
    avatar: '👩🏽‍💻',
    headline: 'Staff ML Engineer | Building Intelligent Search at Scale',
    summary: 'Passionate about building AI systems that understand user intent. Led semantic search initiatives at two unicorn startups. Deep expertise in vector databases, retrieval systems, and LLM-powered applications. Published researcher in information retrieval.',
    currentTitle: 'Staff Machine Learning Engineer',
    currentCompany: 'Notion',
    companySize: '1000-5000',
    industry: 'Enterprise Software',
    yearsOfExperience: 9,
    location: 'San Francisco, CA',
    workHistory: [
      {
        company: 'Notion',
        title: 'Staff Machine Learning Engineer',
        duration: '2022 - Present',
        durationMonths: 30,
        industry: 'Enterprise Software',
        companySize: '1000-5000',
        achievements: ['Led semantic search powering 30M+ users', 'Reduced search latency by 60%', 'Built RAG pipeline for AI assistant'],
        responsibilities: ['ML system design', 'Team leadership', 'Cross-functional collaboration']
      },
      {
        company: 'Stripe',
        title: 'Senior ML Engineer',
        duration: '2019 - 2022',
        durationMonths: 36,
        industry: 'Fintech',
        companySize: '5000+',
        achievements: ['Built fraud detection system saving $50M/year', 'Designed real-time ML inference pipeline', 'Mentored 5 junior engineers'],
        responsibilities: ['ML infrastructure', 'Model deployment', 'Performance optimization']
      },
      {
        company: 'Airbnb',
        title: 'ML Engineer',
        duration: '2016 - 2019',
        durationMonths: 36,
        industry: 'Travel Tech',
        companySize: '5000+',
        achievements: ['Improved search ranking CTR by 25%', 'Implemented personalization engine', 'Published paper on embedding-based retrieval'],
        responsibilities: ['Search ranking', 'Recommendation systems', 'A/B testing']
      }
    ],
    education: [
      { institution: 'Stanford University', degree: 'MS', field: 'Computer Science (AI Track)', tier: 'Tier 1', year: 2016 },
      { institution: 'IIT Bombay', degree: 'BTech', field: 'Computer Science', tier: 'Tier 1', year: 2014 }
    ],
    skills: [
      { name: 'PyTorch', proficiency: 'Expert', endorsements: 142, durationYears: 7, category: 'ML Framework' },
      { name: 'FAISS', proficiency: 'Expert', endorsements: 89, durationYears: 5, category: 'Vector Search' },
      { name: 'Transformer Models', proficiency: 'Expert', endorsements: 118, durationYears: 6, category: 'Deep Learning' },
      { name: 'Python', proficiency: 'Expert', endorsements: 201, durationYears: 9, category: 'Programming' },
      { name: 'Kubernetes', proficiency: 'Advanced', endorsements: 67, durationYears: 4, category: 'Infrastructure' },
      { name: 'LangChain', proficiency: 'Advanced', endorsements: 45, durationYears: 2, category: 'LLM Tooling' },
      { name: 'Pinecone', proficiency: 'Advanced', endorsements: 38, durationYears: 3, category: 'Vector Search' },
      { name: 'System Design', proficiency: 'Expert', endorsements: 95, durationYears: 7, category: 'Architecture' }
    ],
    certifications: [
      { name: 'Google Cloud Professional ML Engineer', issuer: 'Google', year: 2021 },
      { name: 'AWS Solutions Architect', issuer: 'Amazon', year: 2020 }
    ],
    languages: [
      { language: 'English', proficiency: 'Native' },
      { language: 'Hindi', proficiency: 'Native' }
    ],
    signals: {
      profileCompleteness: 97,
      openToWork: true,
      recruiterResponseRate: 92,
      avgResponseTimeHours: 4,
      profileViews30d: 342,
      recruiterSaves30d: 28,
      searchAppearances30d: 1520,
      githubActivityScore: 88,
      interviewCompletionRate: 95,
      offerAcceptanceRate: 67,
      endorsementsReceived: 412,
      noticePeriodDays: 30,
      salaryExpectation: '$220K - $280K',
      relocationPreference: false,
      verifiedEmail: true,
      verifiedPhone: true,
      linkedinConnected: true,
      connectionCount: 2840
    }
  },
  {
    id: 'c2',
    name: 'Marcus Chen',
    avatar: '👨🏻‍💻',
    headline: 'Senior Software Engineer | Full-Stack & Cloud Infrastructure',
    summary: 'Building scalable distributed systems for 7+ years. Strong background in microservices architecture, cloud-native development, and DevOps. Passionate about developer experience and platform engineering.',
    currentTitle: 'Senior Software Engineer',
    currentCompany: 'Datadog',
    companySize: '1000-5000',
    industry: 'Observability',
    yearsOfExperience: 7,
    location: 'New York, NY',
    workHistory: [
      {
        company: 'Datadog',
        title: 'Senior Software Engineer',
        duration: '2021 - Present',
        durationMonths: 42,
        industry: 'Observability',
        companySize: '1000-5000',
        achievements: ['Architected new metrics pipeline handling 1B+ events/day', 'Led migration to Kubernetes', 'Reduced infrastructure costs by 35%'],
        responsibilities: ['Backend architecture', 'Performance engineering', 'Team mentorship']
      },
      {
        company: 'Shopify',
        title: 'Software Engineer',
        duration: '2018 - 2021',
        durationMonths: 36,
        industry: 'E-commerce',
        companySize: '5000+',
        achievements: ['Built payment processing microservice', 'Improved checkout latency by 40%', 'Contributed to Ruby on Rails core'],
        responsibilities: ['Microservices development', 'API design', 'Code review']
      }
    ],
    education: [
      { institution: 'University of Waterloo', degree: 'BCS', field: 'Computer Science', tier: 'Tier 1', year: 2018 }
    ],
    skills: [
      { name: 'Go', proficiency: 'Expert', endorsements: 98, durationYears: 5, category: 'Programming' },
      { name: 'Kubernetes', proficiency: 'Expert', endorsements: 112, durationYears: 5, category: 'Infrastructure' },
      { name: 'Python', proficiency: 'Advanced', endorsements: 89, durationYears: 6, category: 'Programming' },
      { name: 'PostgreSQL', proficiency: 'Expert', endorsements: 76, durationYears: 7, category: 'Database' },
      { name: 'AWS', proficiency: 'Expert', endorsements: 104, durationYears: 6, category: 'Cloud' },
      { name: 'React', proficiency: 'Advanced', endorsements: 54, durationYears: 4, category: 'Frontend' },
      { name: 'Docker', proficiency: 'Expert', endorsements: 87, durationYears: 6, category: 'Infrastructure' }
    ],
    certifications: [
      { name: 'AWS Solutions Architect Professional', issuer: 'Amazon', year: 2022 },
      { name: 'CKA - Certified Kubernetes Administrator', issuer: 'CNCF', year: 2021 }
    ],
    languages: [
      { language: 'English', proficiency: 'Native' },
      { language: 'Mandarin', proficiency: 'Fluent' }
    ],
    signals: {
      profileCompleteness: 91,
      openToWork: false,
      recruiterResponseRate: 45,
      avgResponseTimeHours: 48,
      profileViews30d: 189,
      recruiterSaves30d: 12,
      searchAppearances30d: 890,
      githubActivityScore: 92,
      interviewCompletionRate: 88,
      offerAcceptanceRate: 50,
      endorsementsReceived: 287,
      noticePeriodDays: 60,
      salaryExpectation: '$200K - $250K',
      relocationPreference: true,
      verifiedEmail: true,
      verifiedPhone: true,
      linkedinConnected: true,
      connectionCount: 1650
    }
  },
  {
    id: 'c3',
    name: 'Sarah Johnson',
    avatar: '👩🏼‍💻',
    headline: 'AI/ML Lead | NLP & Computer Vision | Ex-Google',
    summary: 'Led AI teams at Google and Meta. Deep expertise in NLP, computer vision, and production ML systems. Published 12 papers in top-tier conferences. Passionate about building AI that serves humanity responsibly.',
    currentTitle: 'AI/ML Lead',
    currentCompany: 'Anthropic',
    companySize: '500-1000',
    industry: 'AI Safety',
    yearsOfExperience: 11,
    location: 'San Francisco, CA',
    workHistory: [
      {
        company: 'Anthropic',
        title: 'AI/ML Lead',
        duration: '2023 - Present',
        durationMonths: 18,
        industry: 'AI Safety',
        companySize: '500-1000',
        achievements: ['Leading alignment research team', 'Developed novel RLHF approach', 'Improved model safety metrics by 40%'],
        responsibilities: ['Research direction', 'Team leadership', 'Model development']
      },
      {
        company: 'Google DeepMind',
        title: 'Senior Research Scientist',
        duration: '2019 - 2023',
        durationMonths: 48,
        industry: 'AI Research',
        companySize: '5000+',
        achievements: ['Published 8 papers at NeurIPS/ICML', 'Led language model pre-training', 'Built multi-modal AI system'],
        responsibilities: ['Research', 'Paper publication', 'PhD mentorship']
      },
      {
        company: 'Meta AI',
        title: 'Research Scientist',
        duration: '2015 - 2019',
        durationMonths: 48,
        industry: 'Social Media',
        companySize: '5000+',
        achievements: ['Contributed to PyTorch development', 'Built content understanding system', 'Developed hate speech detection model'],
        responsibilities: ['Applied research', 'Model training', 'Production deployment']
      }
    ],
    education: [
      { institution: 'MIT', degree: 'PhD', field: 'Computer Science (Machine Learning)', tier: 'Tier 1', year: 2015 },
      { institution: 'UC Berkeley', degree: 'BS', field: 'EECS', tier: 'Tier 1', year: 2011 }
    ],
    skills: [
      { name: 'PyTorch', proficiency: 'Expert', endorsements: 234, durationYears: 9, category: 'ML Framework' },
      { name: 'Transformer Architecture', proficiency: 'Expert', endorsements: 189, durationYears: 7, category: 'Deep Learning' },
      { name: 'RLHF', proficiency: 'Expert', endorsements: 67, durationYears: 3, category: 'AI Safety' },
      { name: 'Python', proficiency: 'Expert', endorsements: 312, durationYears: 11, category: 'Programming' },
      { name: 'TensorFlow', proficiency: 'Expert', endorsements: 178, durationYears: 8, category: 'ML Framework' },
      { name: 'NLP', proficiency: 'Expert', endorsements: 201, durationYears: 10, category: 'AI Domain' },
      { name: 'Research Leadership', proficiency: 'Expert', endorsements: 145, durationYears: 6, category: 'Leadership' },
      { name: 'LLM Training', proficiency: 'Expert', endorsements: 89, durationYears: 4, category: 'AI Domain' }
    ],
    certifications: [],
    languages: [
      { language: 'English', proficiency: 'Native' },
      { language: 'French', proficiency: 'Professional' }
    ],
    signals: {
      profileCompleteness: 94,
      openToWork: false,
      recruiterResponseRate: 25,
      avgResponseTimeHours: 72,
      profileViews30d: 567,
      recruiterSaves30d: 45,
      searchAppearances30d: 2100,
      githubActivityScore: 72,
      interviewCompletionRate: 100,
      offerAcceptanceRate: 33,
      endorsementsReceived: 890,
      noticePeriodDays: 90,
      salaryExpectation: '$350K - $450K',
      relocationPreference: false,
      verifiedEmail: true,
      verifiedPhone: true,
      linkedinConnected: true,
      connectionCount: 4200
    }
  },
  {
    id: 'c4',
    name: 'Raj Patel',
    avatar: '👨🏾‍💻',
    headline: 'Full Stack Developer | React & Node.js Enthusiast',
    summary: 'Experienced full-stack developer with expertise in React, Node.js, and AWS. Built multiple production applications serving millions of users. Passionate about clean code and user experience.',
    currentTitle: 'Software Engineer II',
    currentCompany: 'Freshworks',
    companySize: '1000-5000',
    industry: 'SaaS',
    yearsOfExperience: 4,
    location: 'Bangalore, India',
    workHistory: [
      {
        company: 'Freshworks',
        title: 'Software Engineer II',
        duration: '2022 - Present',
        durationMonths: 30,
        industry: 'SaaS',
        companySize: '1000-5000',
        achievements: ['Built customer dashboard used by 10K+ businesses', 'Improved page load time by 50%'],
        responsibilities: ['Frontend development', 'API development', 'Testing']
      },
      {
        company: 'Zoho',
        title: 'Software Engineer',
        duration: '2020 - 2022',
        durationMonths: 24,
        industry: 'SaaS',
        companySize: '5000+',
        achievements: ['Developed CRM module', 'Built email integration'],
        responsibilities: ['Full-stack development', 'Bug fixes', 'Documentation']
      }
    ],
    education: [
      { institution: 'Anna University', degree: 'BE', field: 'Computer Science', tier: 'Tier 2', year: 2020 }
    ],
    skills: [
      { name: 'React', proficiency: 'Advanced', endorsements: 45, durationYears: 4, category: 'Frontend' },
      { name: 'Node.js', proficiency: 'Advanced', endorsements: 38, durationYears: 4, category: 'Backend' },
      { name: 'JavaScript', proficiency: 'Advanced', endorsements: 52, durationYears: 4, category: 'Programming' },
      { name: 'Python', proficiency: 'Intermediate', endorsements: 12, durationYears: 2, category: 'Programming' },
      { name: 'AWS', proficiency: 'Intermediate', endorsements: 18, durationYears: 2, category: 'Cloud' },
      { name: 'MongoDB', proficiency: 'Advanced', endorsements: 28, durationYears: 3, category: 'Database' }
    ],
    certifications: [
      { name: 'AWS Cloud Practitioner', issuer: 'Amazon', year: 2022 }
    ],
    languages: [
      { language: 'English', proficiency: 'Professional' },
      { language: 'Tamil', proficiency: 'Native' },
      { language: 'Hindi', proficiency: 'Fluent' }
    ],
    signals: {
      profileCompleteness: 78,
      openToWork: true,
      recruiterResponseRate: 85,
      avgResponseTimeHours: 2,
      profileViews30d: 89,
      recruiterSaves30d: 3,
      searchAppearances30d: 340,
      githubActivityScore: 65,
      interviewCompletionRate: 90,
      offerAcceptanceRate: 80,
      endorsementsReceived: 98,
      noticePeriodDays: 30,
      salaryExpectation: '$80K - $100K',
      relocationPreference: true,
      verifiedEmail: true,
      verifiedPhone: true,
      linkedinConnected: true,
      connectionCount: 520
    }
  },
  {
    id: 'c5',
    name: 'Elena Rodriguez',
    avatar: '👩🏻‍💻',
    headline: 'Principal Engineer | Search & Recommendations | Building the Future of Discovery',
    summary: 'Architect of search and recommendation systems at scale. 12 years of experience building information retrieval systems, vector search engines, and personalization platforms. Former tech lead at Netflix and Spotify. Believe in building with empathy.',
    currentTitle: 'Principal Engineer',
    currentCompany: 'Elastic',
    companySize: '1000-5000',
    industry: 'Search Technology',
    yearsOfExperience: 12,
    location: 'Austin, TX',
    workHistory: [
      {
        company: 'Elastic',
        title: 'Principal Engineer',
        duration: '2022 - Present',
        durationMonths: 30,
        industry: 'Search Technology',
        companySize: '1000-5000',
        achievements: ['Designed hybrid search architecture', 'Led vector search integration', 'Reduced query latency by 70%'],
        responsibilities: ['Technical strategy', 'Architecture design', 'Engineering culture']
      },
      {
        company: 'Netflix',
        title: 'Staff Engineer',
        duration: '2018 - 2022',
        durationMonths: 48,
        industry: 'Streaming',
        companySize: '5000+',
        achievements: ['Built personalization engine for 200M+ users', 'Designed A/B testing framework', 'Led search quality team'],
        responsibilities: ['Search ranking', 'Recommendations', 'ML infrastructure']
      },
      {
        company: 'Spotify',
        title: 'Senior Engineer',
        duration: '2014 - 2018',
        durationMonths: 48,
        industry: 'Music Streaming',
        companySize: '1000-5000',
        achievements: ['Built music recommendation engine', 'Developed Discover Weekly pipeline', 'Scaled search to 100M+ queries/day'],
        responsibilities: ['Backend development', 'ML pipelines', 'Data engineering']
      },
      {
        company: 'Yahoo',
        title: 'Software Engineer',
        duration: '2012 - 2014',
        durationMonths: 24,
        industry: 'Internet',
        companySize: '5000+',
        achievements: ['Improved search relevance', 'Built query understanding system'],
        responsibilities: ['Search engineering', 'NLP', 'Feature engineering']
      }
    ],
    education: [
      { institution: 'Carnegie Mellon University', degree: 'MS', field: 'Language Technologies', tier: 'Tier 1', year: 2012 },
      { institution: 'Universidad de Buenos Aires', degree: 'BS', field: 'Computer Science', tier: 'Tier 2', year: 2010 }
    ],
    skills: [
      { name: 'Elasticsearch', proficiency: 'Expert', endorsements: 198, durationYears: 10, category: 'Search' },
      { name: 'FAISS', proficiency: 'Expert', endorsements: 112, durationYears: 6, category: 'Vector Search' },
      { name: 'Python', proficiency: 'Expert', endorsements: 245, durationYears: 12, category: 'Programming' },
      { name: 'Java', proficiency: 'Expert', endorsements: 167, durationYears: 10, category: 'Programming' },
      { name: 'Spark', proficiency: 'Expert', endorsements: 134, durationYears: 8, category: 'Data Engineering' },
      { name: 'Recommendation Systems', proficiency: 'Expert', endorsements: 156, durationYears: 10, category: 'AI Domain' },
      { name: 'Information Retrieval', proficiency: 'Expert', endorsements: 123, durationYears: 12, category: 'AI Domain' },
      { name: 'System Design', proficiency: 'Expert', endorsements: 178, durationYears: 10, category: 'Architecture' },
      { name: 'Pinecone', proficiency: 'Advanced', endorsements: 45, durationYears: 3, category: 'Vector Search' }
    ],
    certifications: [
      { name: 'Elastic Certified Engineer', issuer: 'Elastic', year: 2022 }
    ],
    languages: [
      { language: 'English', proficiency: 'Fluent' },
      { language: 'Spanish', proficiency: 'Native' },
      { language: 'Portuguese', proficiency: 'Professional' }
    ],
    signals: {
      profileCompleteness: 96,
      openToWork: true,
      recruiterResponseRate: 78,
      avgResponseTimeHours: 8,
      profileViews30d: 412,
      recruiterSaves30d: 35,
      searchAppearances30d: 1890,
      githubActivityScore: 82,
      interviewCompletionRate: 92,
      offerAcceptanceRate: 60,
      endorsementsReceived: 678,
      noticePeriodDays: 45,
      salaryExpectation: '$280K - $350K',
      relocationPreference: true,
      verifiedEmail: true,
      verifiedPhone: true,
      linkedinConnected: true,
      connectionCount: 3100
    }
  },
  {
    id: 'c6',
    name: 'Alex Kim',
    avatar: '🧑🏻‍💻',
    headline: 'AI Engineer | LLMs & Generative AI | Building Intelligent Systems',
    summary: 'Generative AI specialist with deep experience in LLM fine-tuning, prompt engineering, and production deployment. Built AI products used by Fortune 500 companies. Strong believer in responsible AI development.',
    currentTitle: 'Senior AI Engineer',
    currentCompany: 'Scale AI',
    companySize: '500-1000',
    industry: 'AI Infrastructure',
    yearsOfExperience: 6,
    location: 'Seattle, WA',
    workHistory: [
      {
        company: 'Scale AI',
        title: 'Senior AI Engineer',
        duration: '2022 - Present',
        durationMonths: 30,
        industry: 'AI Infrastructure',
        companySize: '500-1000',
        achievements: ['Built LLM evaluation framework', 'Designed data quality pipeline for RLHF', 'Led fine-tuning infrastructure'],
        responsibilities: ['LLM systems', 'Data pipelines', 'Model evaluation']
      },
      {
        company: 'OpenAI',
        title: 'ML Engineer',
        duration: '2020 - 2022',
        durationMonths: 24,
        industry: 'AI Research',
        companySize: '200-500',
        achievements: ['Contributed to GPT model training', 'Built API inference pipeline', 'Optimized model serving latency'],
        responsibilities: ['Model training', 'Infrastructure', 'Performance optimization']
      },
      {
        company: 'Microsoft',
        title: 'Software Engineer',
        duration: '2018 - 2020',
        durationMonths: 24,
        industry: 'Technology',
        companySize: '5000+',
        achievements: ['Built Azure Cognitive Services features', 'Developed NLP APIs'],
        responsibilities: ['API development', 'ML integration', 'Testing']
      }
    ],
    education: [
      { institution: 'University of Washington', degree: 'MS', field: 'Computer Science', tier: 'Tier 1', year: 2018 },
      { institution: 'Seoul National University', degree: 'BS', field: 'Computer Engineering', tier: 'Tier 1', year: 2016 }
    ],
    skills: [
      { name: 'LLM Fine-tuning', proficiency: 'Expert', endorsements: 87, durationYears: 4, category: 'AI Domain' },
      { name: 'PyTorch', proficiency: 'Expert', endorsements: 112, durationYears: 6, category: 'ML Framework' },
      { name: 'LangChain', proficiency: 'Expert', endorsements: 56, durationYears: 2, category: 'LLM Tooling' },
      { name: 'Python', proficiency: 'Expert', endorsements: 167, durationYears: 6, category: 'Programming' },
      { name: 'RLHF', proficiency: 'Advanced', endorsements: 34, durationYears: 2, category: 'AI Safety' },
      { name: 'Prompt Engineering', proficiency: 'Expert', endorsements: 78, durationYears: 3, category: 'AI Domain' },
      { name: 'Hugging Face', proficiency: 'Expert', endorsements: 92, durationYears: 4, category: 'ML Framework' },
      { name: 'Kubernetes', proficiency: 'Advanced', endorsements: 45, durationYears: 4, category: 'Infrastructure' }
    ],
    certifications: [
      { name: 'Deep Learning Specialization', issuer: 'DeepLearning.AI', year: 2020 }
    ],
    languages: [
      { language: 'English', proficiency: 'Fluent' },
      { language: 'Korean', proficiency: 'Native' }
    ],
    signals: {
      profileCompleteness: 93,
      openToWork: true,
      recruiterResponseRate: 88,
      avgResponseTimeHours: 6,
      profileViews30d: 298,
      recruiterSaves30d: 22,
      searchAppearances30d: 1340,
      githubActivityScore: 95,
      interviewCompletionRate: 93,
      offerAcceptanceRate: 75,
      endorsementsReceived: 345,
      noticePeriodDays: 30,
      salaryExpectation: '$200K - $260K',
      relocationPreference: true,
      verifiedEmail: true,
      verifiedPhone: true,
      linkedinConnected: true,
      connectionCount: 1890
    }
  },
  {
    id: 'c7',
    name: 'David Thompson',
    avatar: '👨🏼‍💻',
    headline: 'Full Stack AI Developer | Python | Machine Learning | Cloud',
    summary: 'Versatile developer with knowledge of AI, cloud computing, machine learning, deep learning, natural language processing, computer vision, blockchain, quantum computing, IoT, AR/VR, cybersecurity, and 50+ other technologies. Expert in everything.',
    currentTitle: 'AI Developer',
    currentCompany: 'TechCorp Solutions',
    companySize: '50-200',
    industry: 'IT Consulting',
    yearsOfExperience: 3,
    location: 'Remote',
    workHistory: [
      {
        company: 'TechCorp Solutions',
        title: 'AI Developer',
        duration: '2023 - Present',
        durationMonths: 18,
        industry: 'IT Consulting',
        companySize: '50-200',
        achievements: ['Built chatbot for client', 'Implemented basic ML pipeline'],
        responsibilities: ['Development', 'Client communication']
      },
      {
        company: 'Freelance',
        title: 'Full Stack Developer',
        duration: '2021 - 2023',
        durationMonths: 24,
        industry: 'Freelance',
        companySize: '1',
        achievements: ['Completed 15+ freelance projects', 'Built portfolio website'],
        responsibilities: ['Web development', 'Client projects']
      }
    ],
    education: [
      { institution: 'Online University', degree: 'BS', field: 'Information Technology', tier: 'Tier 3', year: 2021 }
    ],
    skills: [
      { name: 'Python', proficiency: 'Expert', endorsements: 8, durationYears: 3, category: 'Programming' },
      { name: 'Machine Learning', proficiency: 'Expert', endorsements: 5, durationYears: 2, category: 'AI Domain' },
      { name: 'Deep Learning', proficiency: 'Expert', endorsements: 3, durationYears: 1, category: 'AI Domain' },
      { name: 'Blockchain', proficiency: 'Expert', endorsements: 2, durationYears: 1, category: 'Emerging Tech' },
      { name: 'Quantum Computing', proficiency: 'Expert', endorsements: 1, durationYears: 1, category: 'Emerging Tech' },
      { name: 'Cybersecurity', proficiency: 'Expert', endorsements: 2, durationYears: 1, category: 'Security' },
      { name: 'IoT', proficiency: 'Expert', endorsements: 1, durationYears: 1, category: 'Emerging Tech' },
      { name: 'AR/VR', proficiency: 'Expert', endorsements: 1, durationYears: 1, category: 'Emerging Tech' },
      { name: 'React', proficiency: 'Expert', endorsements: 4, durationYears: 2, category: 'Frontend' },
      { name: 'TensorFlow', proficiency: 'Expert', endorsements: 3, durationYears: 1, category: 'ML Framework' }
    ],
    certifications: [
      { name: 'Udemy ML Bootcamp', issuer: 'Udemy', year: 2022 },
      { name: 'Coursera Deep Learning', issuer: 'Coursera', year: 2022 },
      { name: 'Google Analytics', issuer: 'Google', year: 2021 }
    ],
    languages: [
      { language: 'English', proficiency: 'Native' }
    ],
    signals: {
      profileCompleteness: 65,
      openToWork: true,
      recruiterResponseRate: 95,
      avgResponseTimeHours: 1,
      profileViews30d: 23,
      recruiterSaves30d: 0,
      searchAppearances30d: 120,
      githubActivityScore: 15,
      interviewCompletionRate: 60,
      offerAcceptanceRate: 100,
      endorsementsReceived: 18,
      noticePeriodDays: 0,
      salaryExpectation: '$150K - $200K',
      relocationPreference: true,
      verifiedEmail: true,
      verifiedPhone: false,
      linkedinConnected: false,
      connectionCount: 89
    }
  },
  {
    id: 'c8',
    name: 'Aisha Williams',
    avatar: '👩🏿‍💻',
    headline: 'ML Infrastructure Engineer | MLOps | Making ML Work in Production',
    summary: 'Bridging the gap between ML research and production. 8 years building reliable ML infrastructure, feature stores, model serving systems, and ML observability platforms. Believe that the hardest part of ML is not the model.',
    currentTitle: 'Staff MLOps Engineer',
    currentCompany: 'Uber',
    companySize: '5000+',
    industry: 'Transportation',
    yearsOfExperience: 8,
    location: 'San Francisco, CA',
    workHistory: [
      {
        company: 'Uber',
        title: 'Staff MLOps Engineer',
        duration: '2021 - Present',
        durationMonths: 42,
        industry: 'Transportation',
        companySize: '5000+',
        achievements: ['Built feature store serving 1000+ models', 'Designed ML observability platform', 'Reduced model deployment time from weeks to hours'],
        responsibilities: ['ML infrastructure', 'Platform architecture', 'Cross-team alignment']
      },
      {
        company: 'Lyft',
        title: 'Senior ML Engineer',
        duration: '2018 - 2021',
        durationMonths: 36,
        industry: 'Transportation',
        companySize: '1000-5000',
        achievements: ['Built real-time ML serving platform', 'Developed model monitoring system', 'Led MLOps best practices'],
        responsibilities: ['ML platform', 'Model deployment', 'Monitoring']
      },
      {
        company: 'Twitter',
        title: 'ML Engineer',
        duration: '2016 - 2018',
        durationMonths: 24,
        industry: 'Social Media',
        companySize: '5000+',
        achievements: ['Built timeline ranking pipeline', 'Implemented online learning system'],
        responsibilities: ['ML pipelines', 'Data processing', 'Feature engineering']
      }
    ],
    education: [
      { institution: 'Georgia Tech', degree: 'MS', field: 'Computer Science (ML Specialization)', tier: 'Tier 1', year: 2016 },
      { institution: 'Howard University', degree: 'BS', field: 'Computer Science', tier: 'Tier 2', year: 2014 }
    ],
    skills: [
      { name: 'MLflow', proficiency: 'Expert', endorsements: 134, durationYears: 5, category: 'MLOps' },
      { name: 'Kubernetes', proficiency: 'Expert', endorsements: 112, durationYears: 6, category: 'Infrastructure' },
      { name: 'Python', proficiency: 'Expert', endorsements: 189, durationYears: 8, category: 'Programming' },
      { name: 'Spark', proficiency: 'Expert', endorsements: 98, durationYears: 7, category: 'Data Engineering' },
      { name: 'Docker', proficiency: 'Expert', endorsements: 87, durationYears: 6, category: 'Infrastructure' },
      { name: 'Feature Stores', proficiency: 'Expert', endorsements: 67, durationYears: 4, category: 'MLOps' },
      { name: 'AWS', proficiency: 'Expert', endorsements: 98, durationYears: 7, category: 'Cloud' },
      { name: 'Go', proficiency: 'Advanced', endorsements: 45, durationYears: 4, category: 'Programming' }
    ],
    certifications: [
      { name: 'AWS ML Specialty', issuer: 'Amazon', year: 2021 },
      { name: 'Google Professional ML Engineer', issuer: 'Google', year: 2020 },
      { name: 'CKA', issuer: 'CNCF', year: 2019 }
    ],
    languages: [
      { language: 'English', proficiency: 'Native' }
    ],
    signals: {
      profileCompleteness: 95,
      openToWork: true,
      recruiterResponseRate: 82,
      avgResponseTimeHours: 12,
      profileViews30d: 267,
      recruiterSaves30d: 19,
      searchAppearances30d: 1120,
      githubActivityScore: 78,
      interviewCompletionRate: 96,
      offerAcceptanceRate: 55,
      endorsementsReceived: 534,
      noticePeriodDays: 30,
      salaryExpectation: '$250K - $310K',
      relocationPreference: false,
      verifiedEmail: true,
      verifiedPhone: true,
      linkedinConnected: true,
      connectionCount: 2340
    }
  },
  {
    id: 'c9',
    name: 'James O\'Brien',
    avatar: '👨🏼‍💻',
    headline: 'Data Scientist | Analytics & Insights',
    summary: 'Data scientist with experience in statistical analysis, A/B testing, and basic machine learning. Currently working on customer analytics and business intelligence dashboards.',
    currentTitle: 'Data Scientist',
    currentCompany: 'Accenture',
    companySize: '5000+',
    industry: 'Consulting',
    yearsOfExperience: 5,
    location: 'Chicago, IL',
    workHistory: [
      {
        company: 'Accenture',
        title: 'Data Scientist',
        duration: '2021 - Present',
        durationMonths: 42,
        industry: 'Consulting',
        companySize: '5000+',
        achievements: ['Built customer churn prediction model', 'Created executive dashboards'],
        responsibilities: ['Data analysis', 'Reporting', 'Model development']
      },
      {
        company: 'Deloitte',
        title: 'Junior Data Analyst',
        duration: '2019 - 2021',
        durationMonths: 24,
        industry: 'Consulting',
        companySize: '5000+',
        achievements: ['Automated reporting process', 'Built data pipelines'],
        responsibilities: ['Data cleaning', 'SQL queries', 'Visualization']
      }
    ],
    education: [
      { institution: 'University of Illinois', degree: 'MS', field: 'Statistics', tier: 'Tier 1', year: 2019 },
      { institution: 'University of Michigan', degree: 'BS', field: 'Mathematics', tier: 'Tier 1', year: 2017 }
    ],
    skills: [
      { name: 'Python', proficiency: 'Advanced', endorsements: 56, durationYears: 5, category: 'Programming' },
      { name: 'SQL', proficiency: 'Expert', endorsements: 78, durationYears: 5, category: 'Database' },
      { name: 'Tableau', proficiency: 'Expert', endorsements: 67, durationYears: 4, category: 'Visualization' },
      { name: 'R', proficiency: 'Advanced', endorsements: 45, durationYears: 4, category: 'Programming' },
      { name: 'scikit-learn', proficiency: 'Advanced', endorsements: 34, durationYears: 3, category: 'ML Framework' },
      { name: 'Statistics', proficiency: 'Expert', endorsements: 89, durationYears: 5, category: 'Analytics' }
    ],
    certifications: [
      { name: 'Tableau Desktop Specialist', issuer: 'Tableau', year: 2021 }
    ],
    languages: [
      { language: 'English', proficiency: 'Native' }
    ],
    signals: {
      profileCompleteness: 82,
      openToWork: false,
      recruiterResponseRate: 60,
      avgResponseTimeHours: 24,
      profileViews30d: 78,
      recruiterSaves30d: 2,
      searchAppearances30d: 450,
      githubActivityScore: 35,
      interviewCompletionRate: 85,
      offerAcceptanceRate: 70,
      endorsementsReceived: 189,
      noticePeriodDays: 60,
      salaryExpectation: '$130K - $160K',
      relocationPreference: true,
      verifiedEmail: true,
      verifiedPhone: true,
      linkedinConnected: true,
      connectionCount: 890
    }
  },
  {
    id: 'c10',
    name: 'Wei Zhang',
    avatar: '👨🏻‍💻',
    headline: 'Research Engineer | NLP & Search Systems | Open Source Contributor',
    summary: 'Building the next generation of search and language understanding systems. Core contributor to sentence-transformers and multiple open-source NLP projects. Strong research background with practical engineering skills.',
    currentTitle: 'Research Engineer',
    currentCompany: 'Cohere',
    companySize: '200-500',
    industry: 'AI',
    yearsOfExperience: 5,
    location: 'Toronto, Canada',
    workHistory: [
      {
        company: 'Cohere',
        title: 'Research Engineer',
        duration: '2022 - Present',
        durationMonths: 30,
        industry: 'AI',
        companySize: '200-500',
        achievements: ['Developed embedding models used by 10K+ developers', 'Built semantic search benchmark', 'Published 3 papers on retrieval'],
        responsibilities: ['Model development', 'Research', 'Open source']
      },
      {
        company: 'Hugging Face',
        title: 'ML Engineer',
        duration: '2020 - 2022',
        durationMonths: 24,
        industry: 'AI',
        companySize: '100-200',
        achievements: ['Contributed to Transformers library', 'Built model evaluation pipeline', 'Created popular dataset'],
        responsibilities: ['Open source development', 'Model training', 'Community engagement']
      },
      {
        company: 'University of Toronto',
        title: 'Research Assistant',
        duration: '2019 - 2020',
        durationMonths: 12,
        industry: 'Academia',
        companySize: 'University',
        achievements: ['Published NLP research paper', 'Built text classification system'],
        responsibilities: ['Research', 'Experimentation', 'Paper writing']
      }
    ],
    education: [
      { institution: 'University of Toronto', degree: 'MS', field: 'Computer Science (NLP)', tier: 'Tier 1', year: 2020 },
      { institution: 'Tsinghua University', degree: 'BS', field: 'Computer Science', tier: 'Tier 1', year: 2018 }
    ],
    skills: [
      { name: 'Sentence Transformers', proficiency: 'Expert', endorsements: 78, durationYears: 4, category: 'NLP' },
      { name: 'PyTorch', proficiency: 'Expert', endorsements: 98, durationYears: 5, category: 'ML Framework' },
      { name: 'Python', proficiency: 'Expert', endorsements: 134, durationYears: 6, category: 'Programming' },
      { name: 'Hugging Face', proficiency: 'Expert', endorsements: 112, durationYears: 4, category: 'ML Framework' },
      { name: 'FAISS', proficiency: 'Expert', endorsements: 67, durationYears: 4, category: 'Vector Search' },
      { name: 'NLP', proficiency: 'Expert', endorsements: 89, durationYears: 5, category: 'AI Domain' },
      { name: 'Retrieval Models', proficiency: 'Expert', endorsements: 56, durationYears: 4, category: 'AI Domain' },
      { name: 'Cross-Encoders', proficiency: 'Expert', endorsements: 34, durationYears: 3, category: 'NLP' }
    ],
    certifications: [],
    languages: [
      { language: 'English', proficiency: 'Fluent' },
      { language: 'Mandarin', proficiency: 'Native' }
    ],
    signals: {
      profileCompleteness: 89,
      openToWork: true,
      recruiterResponseRate: 75,
      avgResponseTimeHours: 18,
      profileViews30d: 234,
      recruiterSaves30d: 15,
      searchAppearances30d: 980,
      githubActivityScore: 98,
      interviewCompletionRate: 90,
      offerAcceptanceRate: 60,
      endorsementsReceived: 389,
      noticePeriodDays: 30,
      salaryExpectation: '$180K - $230K',
      relocationPreference: true,
      verifiedEmail: true,
      verifiedPhone: true,
      linkedinConnected: true,
      connectionCount: 1560
    }
  },
  {
    id: 'c11',
    name: 'Fatima Al-Hassan',
    avatar: '👩🏽‍💻',
    headline: 'Engineering Manager | AI Platform | People-First Leader',
    summary: 'Engineering leader building high-performing AI teams. 10+ years of experience spanning IC and management roles. Built ML platforms at LinkedIn and Pinterest. Deeply passionate about growing engineers and building inclusive teams.',
    currentTitle: 'Engineering Manager, AI Platform',
    currentCompany: 'LinkedIn',
    companySize: '5000+',
    industry: 'Professional Networking',
    yearsOfExperience: 10,
    location: 'Sunnyvale, CA',
    workHistory: [
      {
        company: 'LinkedIn',
        title: 'Engineering Manager, AI Platform',
        duration: '2021 - Present',
        durationMonths: 42,
        industry: 'Professional Networking',
        companySize: '5000+',
        achievements: ['Grew team from 5 to 18 engineers', 'Built talent search AI platform', 'Improved recruiter search relevance by 35%'],
        responsibilities: ['Team management', 'Technical strategy', 'Stakeholder management']
      },
      {
        company: 'Pinterest',
        title: 'Senior ML Engineer → Tech Lead',
        duration: '2017 - 2021',
        durationMonths: 48,
        industry: 'Social Media',
        companySize: '1000-5000',
        achievements: ['Led visual search team', 'Built content recommendation system', 'Promoted twice in 4 years'],
        responsibilities: ['Technical leadership', 'ML development', 'Mentorship']
      },
      {
        company: 'IBM Research',
        title: 'Research Engineer',
        duration: '2014 - 2017',
        durationMonths: 36,
        industry: 'Technology',
        companySize: '5000+',
        achievements: ['Published 4 papers', 'Built NLP system for Watson', 'Filed 2 patents'],
        responsibilities: ['Research', 'Prototyping', 'Publication']
      }
    ],
    education: [
      { institution: 'Columbia University', degree: 'MS', field: 'Computer Science', tier: 'Tier 1', year: 2014 },
      { institution: 'American University of Beirut', degree: 'BE', field: 'Computer & Communication Engineering', tier: 'Tier 2', year: 2012 }
    ],
    skills: [
      { name: 'Engineering Management', proficiency: 'Expert', endorsements: 145, durationYears: 5, category: 'Leadership' },
      { name: 'Python', proficiency: 'Expert', endorsements: 167, durationYears: 10, category: 'Programming' },
      { name: 'ML Systems', proficiency: 'Expert', endorsements: 123, durationYears: 8, category: 'AI Domain' },
      { name: 'System Design', proficiency: 'Expert', endorsements: 134, durationYears: 8, category: 'Architecture' },
      { name: 'Search & Ranking', proficiency: 'Expert', endorsements: 89, durationYears: 6, category: 'AI Domain' },
      { name: 'People Management', proficiency: 'Expert', endorsements: 112, durationYears: 5, category: 'Leadership' },
      { name: 'Spark', proficiency: 'Advanced', endorsements: 67, durationYears: 6, category: 'Data Engineering' }
    ],
    certifications: [],
    languages: [
      { language: 'English', proficiency: 'Fluent' },
      { language: 'Arabic', proficiency: 'Native' },
      { language: 'French', proficiency: 'Professional' }
    ],
    signals: {
      profileCompleteness: 92,
      openToWork: false,
      recruiterResponseRate: 35,
      avgResponseTimeHours: 48,
      profileViews30d: 345,
      recruiterSaves30d: 25,
      searchAppearances30d: 1560,
      githubActivityScore: 45,
      interviewCompletionRate: 100,
      offerAcceptanceRate: 40,
      endorsementsReceived: 567,
      noticePeriodDays: 90,
      salaryExpectation: '$300K - $380K',
      relocationPreference: false,
      verifiedEmail: true,
      verifiedPhone: true,
      linkedinConnected: true,
      connectionCount: 3800
    }
  },
  {
    id: 'c12',
    name: 'Carlos Mendez',
    avatar: '👨🏽‍💻',
    headline: 'Backend Engineer | Distributed Systems | Open to New Opportunities',
    summary: 'Solid backend engineer with experience in distributed systems and microservices. Looking for my next challenge in an AI-driven company. Self-taught in ML and actively building side projects to transition into ML engineering.',
    currentTitle: 'Backend Engineer',
    currentCompany: 'Mercado Libre',
    companySize: '5000+',
    industry: 'E-commerce',
    yearsOfExperience: 6,
    location: 'Buenos Aires, Argentina',
    workHistory: [
      {
        company: 'Mercado Libre',
        title: 'Backend Engineer',
        duration: '2020 - Present',
        durationMonths: 54,
        industry: 'E-commerce',
        companySize: '5000+',
        achievements: ['Built search indexing pipeline for 300M+ products', 'Designed event-driven architecture', 'Improved search latency by 45%'],
        responsibilities: ['Backend development', 'Search infrastructure', 'Performance']
      },
      {
        company: 'Globant',
        title: 'Junior Developer',
        duration: '2018 - 2020',
        durationMonths: 24,
        industry: 'IT Services',
        companySize: '5000+',
        achievements: ['Built microservices for banking client', 'Learned distributed systems'],
        responsibilities: ['Development', 'Testing', 'Documentation']
      }
    ],
    education: [
      { institution: 'Universidad de Buenos Aires', degree: 'BS', field: 'Computer Science', tier: 'Tier 2', year: 2018 }
    ],
    skills: [
      { name: 'Java', proficiency: 'Expert', endorsements: 78, durationYears: 6, category: 'Programming' },
      { name: 'Go', proficiency: 'Advanced', endorsements: 45, durationYears: 3, category: 'Programming' },
      { name: 'Elasticsearch', proficiency: 'Advanced', endorsements: 56, durationYears: 4, category: 'Search' },
      { name: 'Kafka', proficiency: 'Advanced', endorsements: 34, durationYears: 4, category: 'Infrastructure' },
      { name: 'Python', proficiency: 'Intermediate', endorsements: 23, durationYears: 2, category: 'Programming' },
      { name: 'PyTorch', proficiency: 'Beginner', endorsements: 5, durationYears: 1, category: 'ML Framework' },
      { name: 'Docker', proficiency: 'Advanced', endorsements: 45, durationYears: 4, category: 'Infrastructure' },
      { name: 'System Design', proficiency: 'Advanced', endorsements: 34, durationYears: 4, category: 'Architecture' }
    ],
    certifications: [
      { name: 'AWS Solutions Architect Associate', issuer: 'Amazon', year: 2021 },
      { name: 'Stanford ML Course', issuer: 'Coursera/Stanford', year: 2023 }
    ],
    languages: [
      { language: 'Spanish', proficiency: 'Native' },
      { language: 'English', proficiency: 'Professional' },
      { language: 'Portuguese', proficiency: 'Conversational' }
    ],
    signals: {
      profileCompleteness: 85,
      openToWork: true,
      recruiterResponseRate: 90,
      avgResponseTimeHours: 3,
      profileViews30d: 156,
      recruiterSaves30d: 8,
      searchAppearances30d: 670,
      githubActivityScore: 85,
      interviewCompletionRate: 92,
      offerAcceptanceRate: 70,
      endorsementsReceived: 198,
      noticePeriodDays: 30,
      salaryExpectation: '$120K - $160K',
      relocationPreference: true,
      verifiedEmail: true,
      verifiedPhone: true,
      linkedinConnected: true,
      connectionCount: 780
    }
  }
];

export const defaultJobDescription = `Senior AI/ML Engineer - Search & Ranking

About the Role:
We are looking for a Senior AI/ML Engineer to join our Search Intelligence team. You will build and improve our AI-powered search and ranking systems that help millions of users discover the right content.

Responsibilities:
- Design and implement semantic search and ranking algorithms
- Build and deploy ML models for relevance scoring and personalization
- Work with vector databases (FAISS, Pinecone) to power similarity search
- Develop NLP pipelines for query understanding and intent classification
- Optimize search quality metrics and run A/B experiments
- Collaborate with product and engineering teams
- Mentor junior engineers

Requirements:
- 5+ years of experience in ML/AI engineering
- Strong experience with search systems, ranking, or recommendation systems
- Proficiency in Python and ML frameworks (PyTorch, TensorFlow)
- Experience with vector databases and embedding models
- Understanding of transformer architectures and NLP
- Experience with LLM-based applications (RAG, fine-tuning)
- Strong system design skills
- Experience deploying ML models at scale

Nice to Have:
- Published research in IR, NLP, or ML
- Open source contributions
- Experience at a top tech company
- Experience with LangChain, LlamaIndex
- Knowledge of MLOps practices

Culture:
- We value builders who ship fast
- Strong ownership mentality
- Growth mindset
- Collaborative and inclusive environment

Compensation: $200K - $300K + equity
Location: San Francisco, CA (Hybrid)`;
