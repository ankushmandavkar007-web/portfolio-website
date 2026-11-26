export interface ProjectItem {
  id: 'qr-attendance' | 'soc-firewall';
  index: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  typeLabel: string;
  shortDescription: string;
  problemStatement: string;
  role: string;
  contribution: string;
  technologies: string[];
  features: string[];
  architectureSteps: {
    step: string;
    detail: string;
  }[];
  availabilityNote: string;
}

export interface SkillGroup {
  id: string;
  filterKey: 'languages' | 'web' | 'cs-security' | 'design-tools';
  title: string;
  context: string;
  items: {
    name: string;
    application: string;
  }[];
}

export interface TimelineEntry {
  period: string;
  title: string;
  organization: string;
  metric?: string;
  highlights: string[];
}

export const PROFILE = {
  name: 'Ankush Mandavkar',
  shortName: 'Ankush Mandavkar',
  headlineRoles: 'Software Engineer, Web Developer & UI/UX Designer',
  location: 'Mumbai 37, Maharashtra, India',
  phone: '+91 8779942203',
  email: 'ankushmandavkar48@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ankush-mandavkar-a38330426',
  photoUrl: '/assets/aistudio/WhatsApp_Image_2026-11-26_at_4.14.35_PM_4d226f70.jpeg',
  resumeUrl: '/assets/aistudio/Ankush_M_Resume_b6f73bd5.pdf',
  resumeFilename: 'Ankush_Mandavkar_Resume.pdf',
  summary:
    'B.Sc. Information Technology undergraduate at SIES College (University of Mumbai) building full-stack web applications, object-oriented software, and security-focused systems with clean, human-centered interfaces.',
  seekingRole: 'Seeking a Software Developer Internship',
};

export const HERO_METRICS = [
  {
    value: '2024 – 2027',
    label: 'B.Sc. IT · University of Mumbai',
  },
  {
    value: '7.58 SGPI',
    label: 'Current Academic Standing',
  },
  {
    value: '2 Flagship',
    label: 'Web & Cybersecurity Systems',
  },
  {
    value: 'Open Now',
    label: 'Software Developer Internship',
  },
];

export const ABOUT_CHAPTERS = [
  {
    index: '01',
    heading: 'Academic & Technical Foundation',
    body: 'Pursuing a Bachelor of Science in Information Technology at SIES College of Arts, Science and Commerce, University of Mumbai (Expected 2027, SGPI 7.58), building upon a strong analytical base from HSC Commerce (70.33%, SIES College of Commerce and Economics).',
  },
  {
    index: '02',
    heading: 'Engineering & Interface Craft',
    body: 'Grounded in Object-Oriented Programming, Data Structures, and Algorithms across Java, Python, C++, C#/.NET, JavaScript, and TypeScript/TSX. I care equally about reliable backend logic and responsive, intuitive user interfaces.',
  },
  {
    index: '03',
    heading: 'Problem-Solving Mindset',
    body: 'From eliminating manual attendance friction with QR code verification to configuring firewall traffic rules in an SOC network monitoring project, I focus on practical software that solves concrete operational problems.',
  },
  {
    index: '04',
    heading: 'Team Operations & Readiness',
    body: 'Beyond code, contributing to my college events operations team strengthened my coordination, communication, and execution under real timelines. I am actively seeking a Software Developer Internship to contribute to real engineering teams.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    filterKey: 'languages',
    title: 'Programming Languages',
    context: 'Core object-oriented and procedural languages applied across coursework and software builds.',
    items: [
      { name: 'Java', application: 'Object-oriented design & algorithmic problem solving' },
      { name: 'Python', application: 'Backend web applications with Flask & scripting' },
      { name: 'C++', application: 'Data structures, memory awareness & logic' },
      { name: 'C# / .NET', application: 'Structured application & OOP fundamentals' },
    ],
  },
  {
    id: 'web-technologies',
    filterKey: 'web',
    title: 'Web Technologies',
    context: 'Modern markup, styling, and strongly typed client-side application development.',
    items: [
      { name: 'HTML5 & CSS3', application: 'Semantic structure & responsive layout systems' },
      { name: 'JavaScript', application: 'Interactive DOM workflows & client logic' },
      { name: 'TypeScript / TSX', application: 'Type-safe React & component architecture' },
      { name: 'Bootstrap', application: 'Rapid responsive UI grids & form patterns' },
    ],
  },
  {
    id: 'frameworks-backend',
    filterKey: 'web',
    title: 'Frameworks, Runtime & Data',
    context: 'Server-side routing, lightweight persistence, and full-stack application wiring.',
    items: [
      { name: 'Node.js', application: 'JavaScript runtime & modern web tooling' },
      { name: 'Flask', application: 'Python web backend, auth & route handling' },
      { name: 'SQLite', application: 'Relational storage for student & attendance logs' },
    ],
  },
  {
    id: 'cs-fundamentals',
    filterKey: 'cs-security',
    title: 'Computer Science Fundamentals',
    context: 'First-principles thinking for maintainable, well-structured engineering.',
    items: [
      { name: 'Object-Oriented Programming', application: 'Modular classes, encapsulation & reuse' },
      { name: 'Data Structures & Algorithms', application: 'Structured problem decomposition & efficiency' },
      { name: 'Problem Solving', application: 'Debugging, edge-case tracing & logical modeling' },
    ],
  },
  {
    id: 'security-networking',
    filterKey: 'cs-security',
    title: 'Cybersecurity & Networking',
    context: 'Hands-on academic exploration of defensive monitoring and traffic control.',
    items: [
      { name: 'Firewall Configuration', application: 'Inbound & outbound rule policies' },
      { name: 'Network Traffic Filtering', application: 'Packet inspection & access control' },
      { name: 'SOC Monitoring & Threat Detection', application: 'Identifying unauthorized & suspicious activity' },
    ],
  },
  {
    id: 'design-collaboration',
    filterKey: 'design-tools',
    title: 'UI/UX & Operations',
    context: 'Connecting usability thinking with organized team execution.',
    items: [
      { name: 'Interface & Dashboard Design', application: 'Clear visual hierarchy & user-friendly forms' },
      { name: 'Interactive Prototyping', application: 'QR check-in flows & monitoring layouts' },
      { name: 'Event Operations Coordination', application: 'College events logistics & cross-team execution' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'qr-attendance',
    index: '01',
    title: 'QR Code-Based Student Attendance Management System',
    subtitle: 'Full-Stack Web Application & Attendance Dashboard',
    category: 'Full-Stack Web Development',
    year: '2025',
    typeLabel: 'Personal Project',
    shortDescription:
      'A web-based student attendance management application that replaces manual roll calls with unique QR code generation, scanning, authentication, and an interactive attendance dashboard.',
    problemStatement:
      'Traditional classroom attendance tracking relies on manual paper sheets or verbal roll calls, consuming lecture time and introducing transcription errors when managing student records.',
    role: 'Sole Full-Stack Developer & UI Designer',
    contribution:
      'Designed the relational SQLite schema, implemented Flask backend routes and student authentication, built the QR code generation and scanning workflow, and crafted a responsive Bootstrap & JavaScript dashboard.',
    technologies: ['Python', 'Flask', 'HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'SQLite'],
    features: [
      'Student login and session authentication for secure record access',
      'Unique QR code generation paired with camera/code scanning to mark attendance',
      'Interactive dashboard displaying student attendance logs and status summaries',
      'Flask backend integrated with SQLite for persistent storage of students and attendance records',
    ],
    architectureSteps: [
      {
        step: '01. Auth & Session Layer',
        detail: 'Flask verifies student credentials and initializes authenticated session state before permitting check-in.',
      },
      {
        step: '02. QR Token Workflow',
        detail: 'Generates unique session QR codes and decodes scanned tokens via JavaScript to validate attendance.',
      },
      {
        step: '03. SQLite Persistence',
        detail: 'Records verified timestamps and student IDs into normalized SQLite tables powering the dashboard view.',
      },
    ],
    availabilityNote:
      'Representative interactive preview shown below. Source code walkthrough and live demonstration available directly upon request.',
  },
  {
    id: 'soc-firewall',
    index: '02',
    title: 'SOC Firewall – Security Operations & Network Monitoring',
    subtitle: 'Network Security, Traffic Filtering & Threat Detection',
    category: 'Cybersecurity & Systems',
    year: '2026',
    typeLabel: 'Academic Project',
    shortDescription:
      'A cybersecurity project centered on firewall rule management, inbound/outbound traffic filtering, and Security Operations Center (SOC) monitoring to detect unauthorized network activity.',
    problemStatement:
      'Modern networks face continuous exposure to unauthorized access attempts and anomalous traffic patterns, requiring structured firewall policies and proactive SOC visibility.',
    role: 'Developer & Network Security Researcher',
    contribution:
      'Configured and evaluated firewall rule sets, analyzed inbound and outbound network traffic filtering behavior, and applied foundational SOC incident detection and threat management workflows.',
    technologies: [
      'Firewall Management',
      'Traffic Filtering',
      'Network Monitoring',
      'Threat Detection',
      'SOC Concepts',
    ],
    features: [
      'Configurable firewall rules to permit or block inbound and outbound network traffic',
      'Network traffic monitoring designed to surface suspicious patterns and unauthorized access',
      'Applied Security Operations Center (SOC) concepts for incident detection and triage',
      'Structured study of network security principles and cybersecurity threat management',
    ],
    architectureSteps: [
      {
        step: '01. Rule Evaluation',
        detail: 'Inspects incoming and outgoing connection metadata against explicit allow/deny firewall policy rules.',
      },
      {
        step: '02. Traffic Monitoring',
        detail: 'Observes port activity, source addresses, and traffic volume to flag unusual connection attempts.',
      },
      {
        step: '03. SOC Triage',
        detail: 'Categorizes suspicious events for incident detection and defensive network protection responses.',
      },
    ],
    availabilityNote:
      'Interactive rule-filtering simulation included below to illustrate project logic. Full documentation available on request.',
  },
];

export const EDUCATION_TIMELINE: TimelineEntry[] = [
  {
    period: 'June 2024 – Present',
    title: 'Bachelor of Science in Information Technology (B.Sc. IT)',
    organization: 'SIES College of Arts, Science and Commerce · University of Mumbai',
    metric: 'SGPI: 7.58 · Expected 2027',
    highlights: [
      'Core coursework in Object-Oriented Programming, Data Structures and Algorithms, Web Technologies, and Network Security.',
      'Applying classroom theory directly into full-stack web applications and cybersecurity projects.',
    ],
  },
  {
    period: '2024',
    title: 'Higher Secondary Certificate (HSC) – Commerce',
    organization: 'SIES College of Commerce and Economics (Autonomous) · Maharashtra State Board',
    metric: 'Score: 70.33%',
    highlights: [
      'Completed higher secondary education with analytical and quantitative foundations prior to specializing in Information Technology.',
    ],
  },
];

export const EXPERIENCE_TIMELINE: TimelineEntry[] = [
  {
    period: '2026',
    title: 'SOC Firewall – Security Operations & Network Monitoring',
    organization: 'Academic Project · SIES College',
    highlights: [
      'Explored firewall rule configuration, traffic filtering, and SOC threat detection workflows to identify potentially unauthorized network activity.',
    ],
  },
  {
    period: '2025',
    title: 'QR Code-Based Student Attendance Management System',
    organization: 'Personal Full-Stack Project',
    highlights: [
      'Built an end-to-end Python, Flask, Bootstrap, JavaScript, and SQLite web application featuring student authentication, QR scanning, and record dashboards.',
    ],
  },
  {
    period: '2024 – Present',
    title: 'College Events Operations Team',
    organization: 'SIES College of Arts, Science and Commerce · Co-Curricular Leadership',
    highlights: [
      'Developed organizational, logistical planning, and cross-team coordination skills supporting campus events and operations.',
    ],
  },
];
