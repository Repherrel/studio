
import type { Profile } from '@/types';

export const profiles: Profile[] = [
  {
    id: 1,
    name: 'Elena Rodriguez',
    headline: 'Senior Product Manager | AI & Machine Learning',
    email: 'elena.rodriguez@example.com',
    phone: '+1 123-456-7890',
    location: 'San Francisco, USA',
    country: 'USA',
    avatarUrl: 'https://picsum.photos/seed/1/400/500',
    resumeUrl: 'https://placehold.co/600x800.png?text=Elena+Rodriguez%0A%0ASENIOR+PRODUCT+MANAGER%0A%0A---%0A%0ASUMMARY%0A%0ASeasoned+Product+Manager+with+over%0A8+years+of+experience+in+launching%0Aand+scaling+AI-powered+SaaS%0Aproducts.+Passionate+about%0Auser-centric+design+and%0Adata-driven+decision+making.%0A%0A---%0A%0AEXPERIENCE%0A%0AInnovateAI+Corp%0ASenior+Product+Manager%0A%0ADataSolutions+Inc.%0AProduct+Manager',
    summary:
      'Seasoned Product Manager with over 8 years of experience in launching and scaling AI-powered SaaS products. Passionate about user-centric design and data-driven decision making.',
    skills: ['Product Management', 'AI/ML', 'SaaS', 'Agile', 'Roadmap Planning'],
    experience: [
      {
        title: 'Senior Product Manager',
        company: 'InnovateAI Corp',
        duration: '2019 - Present',
        description: 'Led the development of a market-leading machine learning platform, increasing user engagement by 40%.'
      },
      {
        title: 'Product Manager',
        company: 'DataSolutions Inc.',
        duration: '2016 - 2019',
        description: 'Managed a portfolio of B2B data analytics tools.'
      },
    ],
    education: [
      {
        school: 'Stanford University',
        degree: 'Master of Business Administration (MBA)',
        field: 'Business',
        duration: '2014 - 2016',
      },
       {
        school: 'University of California, Berkeley',
        degree: 'B.S. in Computer Science',
        field: 'Computer Science',
        duration: '2010 - 2014',
      },
    ],
  },
  {
    id: 2,
    name: 'Kenji Tanaka',
    headline: 'Lead DevOps Engineer | Cloud Infrastructure & Automation',
    email: 'kenji.tanaka@example.com',
    phone: '+81 90-1234-5678',
    location: 'Tokyo, Japan',
    country: 'Japan',
    avatarUrl: 'https://picsum.photos/seed/2/400/500',
    resumeUrl: 'https://placehold.co/600x800.png?text=Kenji+Tanaka%0A%0ALEAD+DEVOPS+ENGINEER%0A%0A---%0A%0AContact%0A%0AEmail:+kenji.tanaka@example.com%0APhone:+%2B81+90-1234-5678%0ALinkedIn:+linkedin.com/in/kenji%0A%0A---%0A%0ASKILLS%0A%0A-AWS%0A-Kubernetes%0A-Terraform%0A-CI/CD%0A-Python%0A-Go',
    summary:
      'Expert DevOps Engineer with a decade of experience in designing, implementing, and managing scalable cloud infrastructure on AWS and GCP. Proven track record in CI/CD pipeline automation and cost optimization.',
    skills: ['DevOps', 'AWS', 'Kubernetes', 'Terraform', 'CI/CD'],
    experience: [
      {
        title: 'Lead DevOps Engineer',
        company: 'CloudSphere',
        duration: '2018 - Present',
        description: 'Architected and maintained a multi-cloud Kubernetes environment, improving deployment frequency by 200%.'
      },
      {
        title: 'Systems Engineer',
        company: 'TechFrontier',
        duration: '2014 - 2018',
        description: 'Managed Linux servers and automated infrastructure provisioning.'
      },
    ],
    education: [
      {
        school: 'University of Tokyo',
        degree: 'B.E. in Information Science',
        field: 'Information Science',
        duration: '2010 - 2014',
      },
    ],
  },
  {
    id: 3,
    name: 'Fatima Al-Fassi',
    headline: 'UX/UI Design Lead | Mobile & Web Applications',
    email: 'fatima.alfassi@example.com',
    phone: '+971 50-123-4567',
    location: 'Dubai, UAE',
    country: 'UAE',
    avatarUrl: 'https://picsum.photos/seed/3/400/500',
    resumeUrl: 'https://placehold.co/600x800.png?text=Fatima+Al-Fassi%0A%0AUX/UI+DESIGN+LEAD%0A%0A---%0A%0AProfile%0A%0ACreative+and+detail-oriented%0AUX/UI+Design+Lead+with+a+passion%0Afor+crafting+beautiful+and%0Aintuitive+user+experiences.%0A%0A---%0A%0AEXPERIENCE%0A%0ACreative+Oasis%0AUX/UI+Design+Lead%0A%0AAppMakers+Dubai%0AUX+Designer',
    summary:
      'Creative and detail-oriented UX/UI Design Lead with a passion for crafting beautiful and intuitive user experiences. Specialized in mobile-first design and building comprehensive design systems.',
    skills: ['UX Design', 'UI Design', 'Figma', 'Design Systems', 'User Research'],
    experience: [
      {
        title: 'UX/UI Design Lead',
        company: 'Creative Oasis',
        duration: '2017 - Present',
        description: 'Led a team of 5 designers to revamp a major e-commerce app, resulting in a 25% conversion rate increase.'
      },
      {
        title: 'UX Designer',
        company: 'AppMakers Dubai',
        duration: '2015 - 2017',
        description: 'Conducted user research and created wireframes and prototypes for various mobile apps.'
      },
    ],
    education: [
      {
        school: 'American University of Sharjah',
        degree: 'B.S. in Multimedia Design',
        field: 'Design',
        duration: '2011 - 2015',
      },
    ],
  },
    {
    id: 4,
    name: 'David Chen',
    headline: 'Full-Stack Developer | React, Node.js, Python',
    email: 'david.chen@example.com',
    phone: '+44 7700 900123',
    location: 'London, UK',
    country: 'UK',
    avatarUrl: 'https://picsum.photos/seed/4/400/500',
    resumeUrl: 'https://placehold.co/600x800.png?text=David+Chen%0A%0AFULL-STACK+DEVELOPER%0A%0A---%0A%0AExperience%0A%0AFinTech+Solutions+Ltd.%0AFull-Stack+Developer%0A%0AWeb+Weavers%0AJunior+Developer%0A%0A---%0A%0AEducation%0A%0AImperial+College+London%0AM.Eng.+in+Computing%0A%0A---%0A%0ASkills%0A%0AReact,+Node.js,+Python',
    summary:
      'Versatile Full-Stack Developer with a strong background in building robust web applications. Proficient in the MERN stack and experienced with Python for backend services and data processing.',
    skills: ['React', 'Node.js', 'Python', 'MongoDB', 'TypeScript'],
    experience: [
      {
        title: 'Full-Stack Developer',
        company: 'FinTech Solutions Ltd.',
        duration: '2019 - Present',
        description: 'Developed and maintained a real-time trading dashboard using React and WebSockets.'
      },
      {
        title: 'Junior Developer',
        company: 'Web Weavers',
        duration: '2017 - 2019',
        description: 'Built and styled responsive websites for small businesses.'
      },
    ],
    education: [
      {
        school: 'Imperial College London',
        degree: 'M.Eng. in Computing',
        field: 'Computing',
        duration: '2013 - 2017',
      },
    ],
  },
  {
    id: 5,
    name: 'Simone Williams',
    headline: 'Data Scientist | Natural Language Processing',
    email: 'simone.williams@example.com',
    phone: '+1 987-654-3210',
    location: 'New York, USA',
    country: 'USA',
    avatarUrl: 'https://picsum.photos/seed/5/400/500',
    resumeUrl: 'https://placehold.co/600x800.png?text=Simone+Williams%0A%0ADATA+SCIENTIST%0A%0A---%0A%0AEXPERIENCE%0A%0ALexiVerse%0AData+Scientist%0A%0AInsight+Metrics%0AData+Analyst%0A%0A---%0A%0AEDUCATION%0A%0AColumbia+University%0AM.S.+in+Data+Science%0A%0ANew+York+University%0AB.A.+in+Statistics',
    summary:
      'Data Scientist specializing in NLP and text analytics. Experienced in building and deploying machine learning models for sentiment analysis, topic modeling, and chatbots.',
    skills: ['Data Science', 'Python', 'NLP', 'PyTorch', 'Scikit-learn'],
    experience: [
      {
        title: 'Data Scientist',
        company: 'LexiVerse',
        duration: '2018 - Present',
        description: 'Developed an NLP-powered chatbot that reduced customer service response times by 50%.'
      },
      {
        title: 'Data Analyst',
        company: 'Insight Metrics',
        duration: '2016 - 2018',
        description: 'Analyzed large datasets to extract actionable business insights.'
      },
    ],
    education: [
      {
        school: 'Columbia University',
        degree: 'M.S. in Data Science',
        field: 'Data Science',
        duration: '2014 - 2016',
      },
       {
        school: 'New York University',
        degree: 'B.A. in Statistics',
        field: 'Statistics',
        duration: '2010 - 2014',
      },
    ],
  },
  {
    id: 6,
    name: 'Alex Schmidt',
    headline: 'Cybersecurity Analyst | Threat Intelligence',
    email: 'alex.schmidt@example.com',
    phone: '+49 176 12345678',
    location: 'Berlin, Germany',
    country: 'Germany',
    avatarUrl: 'https://picsum.photos/seed/6/400/500',
    resumeUrl: 'https://placehold.co/600x800.png?text=Alex+Schmidt%0A%0ACYBERSECURITY+ANALYST%0A%0A---%0A%0ACertifications%0A%0ACertified+Ethical+Hacker+(CEH)%0ACompTIA+Security%2B%0A%0A---%0A%0AEXPERIENCE%0A%0ASecureNet+GmbH%0ACybersecurity+Analyst%0A%0ABerlin+Tech+Group%0AIT+Support+Specialist',
    summary:
      'Certified Cybersecurity Analyst focused on threat intelligence and incident response. Skilled in network security, penetration testing, and forensic analysis.',
    skills: ['Cybersecurity', 'Threat Intelligence', 'Penetration Testing', 'SIEM', 'Incident Response'],
    experience: [
      {
        title: 'Cybersecurity Analyst',
        company: 'SecureNet GmbH',
        duration: '2019 - Present',
        description: 'Monitored security alerts and led incident response for a major financial institution.'
      },
      {
        title: 'IT Support Specialist',
        company: 'Berlin Tech Group',
        duration: '2017 - 2019',
        description: 'Provided technical support and managed internal IT security policies.'
      },
    ],
    education: [
      {
        school: 'Technical University of Berlin',
        degree: 'B.S. in Computer Engineering',
        field: 'Computer Engineering',
        duration: '2013 - 2017',
      },
    ],
  },
];

    