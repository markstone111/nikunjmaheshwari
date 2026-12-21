export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  orgUrl?: string;
  period: string;
  location: string;
  badge: string;
  badgeColor: 'green' | 'yellow' | 'pink' | 'blue' | 'purple';
  responsibilities: string[];
  technologies: string[];
  metric?: string;
}

export const experiencesData: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Web & Cloud Lead',
    organization: 'Google Developers Group On Campus NEHU',
    orgUrl: 'https://gdgnehu.pages.dev/',
    period: 'SEP 2026 - PRESENT',
    location: 'Shillong, Meghalaya, India',
    badge: 'CURRENT ROLE',
    badgeColor: 'green',
    responsibilities: [
      'Spearheading campus-wide web engineering and cloud computing initiatives, driving hands-on development within the student developer community.',
      'Architecting and delivering practical technical workshops, live build sessions, and peer mentorship tracks on modern web and cloud workflows.',
      'Collaborating with chapter leads to foster an active culture of open-source building, system design, and real-world deployment on campus.'
    ],
    technologies: ['Web Development', 'Cloud Computing', 'React', 'TypeScript', 'Firebase', 'DevOps'],
    metric: 'Leading Web & Cloud Track // Campus Developer Community'
  },
  {
    id: 'exp-2',
    role: 'IT Recruiter Intern',
    organization: 'Pacer Group',
    orgUrl: 'https://thepacer.com/',
    period: 'AUG 2026 - DEC 2026',
    location: 'Mohali, Punjab, India',
    badge: 'INTERNSHIP',
    badgeColor: 'yellow',
    responsibilities: [
      'Screened and evaluated engineering candidates for enterprise IT roles supporting Fortune 500 clients, including Comcast, Wipro, and AT&T.',
      'Matched candidate profiles against complex technical requirements across software development, cloud architecture, and IT infrastructure.',
      'Streamlined technical talent sourcing and initial profile assessments across fast-paced hiring pipelines.'
    ],
    technologies: ['ATS', 'Technical Screening', 'Software Development Lifecycle', 'Talent Sourcing', 'Cloud', 'IT Infrastructure', 'Communication'],
    metric: 'Screened Candidates for Fortune 500 Companies (Comcast, Wipro, AT&T)'
  },
  {
    id: 'exp-3',
    role: 'Operations and Strategy Head',
    organization: 'Codemate – College Tech Community',
    orgUrl: 'https://codematenehu.tech/',
    period: 'APR 2026 - SEP 2026',
    location: 'Shillong, Meghalaya, India',
    badge: 'LEADERSHIP',
    badgeColor: 'pink',
    responsibilities: [
      'Directed end-to-end event operations and strategic execution, ensuring seamless cross-team coordination among core members to maximize event output.',
      'Partnered with startups and community builders to conduct technical coding events and hands-on industry-aligned workshops.',
      'Established structured operational workflows and planning timelines to scale community initiatives across campus.'
    ],
    technologies: ['Operations', 'Strategy', 'Event Execution', 'Team Coordination', 'Startup Collaboration', 'Leadership'],
    metric: 'Led Core Operations // Startup-Backed Coding Events & Workshops'
  },
  {
    id: 'exp-4',
    role: 'Technical Team Member',
    organization: 'Codemate – College Tech Community',
    orgUrl: 'https://codematenehu.tech/',
    period: 'SEP 2025 - MAR 2026',
    location: 'Shillong, Meghalaya, India',
    badge: 'TECHNICAL TEAM',
    badgeColor: 'blue',
    responsibilities: [
      'Conducted flagship Codefest competitions featuring competitive coding, speed typing, and multi-round programming challenges.',
      'Collaborated on organizing coding events and hands-on workshops tailored for practical engineering skill building.',
      'Built Mate-Bot - a RAG based tech support bot for student queries on MCP/MQP/Placements and events in college.'
    ],
    technologies: ['Competitive Coding', 'DSA', 'RAG', 'Workshops', 'Problem Curation', 'Event Tech'],
    metric: 'Executed Codefest // Hands-On Skill-Building Workshops // MateBot (RAG)'
  },
  {
    id: 'exp-5',
    role: 'Assistant Executive Secretary',
    organization: 'CYPHER – College Coding Group',
    orgUrl: 'https://www.instagram.com/cipher_nehu/',
    period: 'SEP 2024 - AUG 2026',
    location: 'Shillong, Meghalaya, India',
    badge: 'LEADERSHIP',
    badgeColor: 'purple',
    responsibilities: [
      'Organized coding events and technical workshops to strengthen peer-to-peer engineering engagement across the official college coding club.',
      'Boosted student participation across technical tracks through targeted campus outreach initiatives and structured promotion.',
      'Managed executive team coordination and event logistics consistently across a two-year leadership tenure.'
    ],
    technologies: ['Community Building', 'Team Coordination', 'Technical Workshops', 'Student Outreach', 'Event Logistics'],
    metric: '2-Year Leadership Tenure // Scaled Campus Coding Participation'
  },
  {
    id: 'exp-6',
    role: 'AI & Machine Learning Internship',
    organization: 'AICTE',
    orgUrl: 'https://internship.aicte-india.org/',
    period: 'DEC 2024 - JAN 2025',
    location: 'Remote, India',
    badge: 'INTERNSHIP',
    badgeColor: 'yellow',
    responsibilities: [
      'Built a real-time human pose detection web application using Python, TensorFlow, and OpenCV for automated body posture analysis.',
      'Implemented TensorFlow.js for real-time client-side body posture inference through live webcam video streams.',
    ],
    technologies: ['Python', 'TensorFlow', 'TensorFlow.js', 'OpenCV', 'Streamlit', 'Machine Learning'],
    metric: 'Deployed Real-Time Pose Detection Engine'
  },
  {
    id: 'exp-7',
    role: 'ML Internship',
    organization: 'AICTE',
    orgUrl: 'https://internship.aicte-india.org/',
    period: 'NOV 2024 - DEC 2024',
    location: 'Remote, India',
    badge: 'INTERNSHIP',
    badgeColor: 'purple',
    responsibilities: [
      'Developed an NLP-based intent-classification chatbot using Python, NLTK, and TensorFlow for automated conversational communication.',
      'Designed structured predefined intents, training patterns, and contextual response pipelines to enhance user interaction quality.',
      'Preprocessed and tokenized conversational datasets to train a reliable neural intent-recognition model.'
    ],
    technologies: ['Python', 'NLTK', 'TensorFlow', 'NLP', 'Intent Classification', 'Machine Learning'],
    metric: 'Built Intent-Based NLP Chatbot with TensorFlow & NLTK'
  },
  {
    id: 'exp-8',
    role: 'Core Technical Team Member',
    organization: 'Google Developers Group On Campus NEHU',
    orgUrl: 'https://gdgnehu.pages.dev/',
    period: 'SEP 2024 - JUL 2025',
    location: 'Shillong, Meghalaya, India',
    badge: 'TECHNICAL TEAM',
    badgeColor: 'blue',
    responsibilities: [
      'Contributed to organizing 5+ developer-focused events, hands-on workshops, and technical sessions for student developers.',
      'Assisted in preparing session walkthroughs, configuring developer labs, and mentoring peers during live coding tracks.',
      'Collaborated with the core organizing team to drive technical learning and developer engagement across campus.'
    ],
    technologies: ['Developer Workshops', 'Web Technologies', 'Technical Facilitation', 'Git', 'Community Ops'],
    metric: '5+ Developer Events & Technical Sessions Organized'
  }
];
