
'use client';
import type { Profile } from '@/types';

export const profiles: Profile[] = [
  {
    id: "1",
    name: 'Elena Rodriguez',
    headline: 'Senior UX Designer | Crafting Intuitive Digital Experiences',
    email: 'elena.rodriguez@example.com',
    phone: '+1 123-456-7890',
    location: 'San Francisco, CA',
    country: 'USA',
    avatarUrl: 'https://images.unsplash.com/photo-1593351799227-75df2026356b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHx3b21hbiUyMHBvcnRyYWl0fGVufDB8fHx8MTc1ODY0MDczOHww&ixlib=rb-4.1.0&q=80&w=1080',
    resumeUrl: 'https://i.imgur.com/example-resume-1.png',
    summary:
      'A passionate and user-centric Senior UX Designer with over 8 years of experience in creating engaging and effective digital products. Proven ability to lead design projects from concept to launch, collaborating with cross-functional teams to deliver high-quality solutions that meet user needs and business goals.',
    skills: [
      'UX/UI Design',
      'Figma',
      'Sketch',
      'Adobe XD',
      'User Research',
      'Prototyping',
      'Wireframing',
      'Design Systems',
      'Agile Methodologies',
    ],
    experience: [
      {
        title: 'Senior UX Designer',
        company: 'InnovateTech Solutions',
        startDate: '2020',
        endDate: 'Present',
        description: 'Lead the design of a new enterprise SaaS platform, resulting in a 20% increase in user adoption.',
        duration: '4 Years'
      },
      {
        title: 'UX Designer',
        company: 'DigitalCrafters',
        startDate: '2016',
        endDate: '2020',
        description: 'Designed and launched a mobile app that received a 4.8-star rating on the App Store.',
        duration: '4 Years'
      },
    ],
    education: [
      {
        school: 'Stanford University',
        degree: 'M.S. in Human-Computer Interaction',
        field: 'Human-Computer Interaction',
        duration: '2014 - 2016',
      },
      {
        school: 'University of California, Berkeley',
        degree: 'B.A. in Cognitive Science',
        field: 'Cognitive Science',
        duration: '2010 - 2014',
      },
    ],
    visibility: {
      hideFromCompanies: false,
      workEmailOnly: false,
      isSubscribed: true,
    },
  },
  {
    id: "2",
    name: 'Kenji Tanaka',
    headline: 'Lead Software Engineer | Building Scalable Backend Systems',
    email: 'kenji.tanaka@example.com',
    phone: '+81 90-1234-5678',
    location: 'Tokyo, Japan',
    country: 'Japan',
    avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxtYW4lMjBwb3J0cmFpdHxlbnwwfHx8fDE3NTg1ODI4MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    resumeUrl: 'https://i.imgur.com/example-resume-2.png',
    summary:
      'A results-oriented Lead Software Engineer with a decade of experience in designing, developing, and deploying robust backend services. Specializes in microservices architecture, cloud-native technologies, and leading high-performing engineering teams to deliver innovative software solutions.',
    skills: [
      'Go (Golang)',
      'Python',
      'Kubernetes',
      'Docker',
      'AWS',
      'Microservices',
      'PostgreSQL',
      'System Design',
      'CI/CD',
    ],
    experience: [
      {
        title: 'Lead Software Engineer',
        company: 'CloudSphere Inc.',
        startDate: '2019',
        endDate: 'Present',
        description: 'Led a team of 8 engineers to build a new microservices-based platform, improving system scalability by 50%.',
        duration: '5 Years'
      },
      {
        title: 'Senior Backend Engineer',
        company: 'NextGen Systems',
        startDate: '2015',
        endDate: '2019',
        description: 'Developed and maintained core APIs for a high-traffic e-commerce platform.',
        duration: '4 Years'
      },
    ],
    education: [
      {
        school: 'University of Tokyo',
        degree: 'M.Eng. in Computer Science',
        field: 'Computer Science',
        duration: '2013 - 2015',
      },
       {
        school: 'Kyoto University',
        degree: 'B.Eng. in Information Science',
        field: 'Information Science',
        duration: '2009 - 2013',
      },
    ],
    visibility: {
      hideFromCompanies: true,
      hiddenCompanies: 'OldCorp, Legacy Inc.',
      workEmailOnly: true,
      isSubscribed: true,
    },
  },
  {
    id: "3",
    name: 'Fatima Al-Fassi',
    headline: 'Product Manager | AI & Machine Learning Products',
    email: 'fatima.alfassi@example.com',
    phone: '+971 50 123 4567',
    location: 'Dubai, UAE',
    country: 'UAE',
    avatarUrl: 'https://images.unsplash.com/photo-1719087358997-12957d0859e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHx3b21hbiUyMHNtaWxpbmd8ZW58MHx8fHwxNzU4NjU1Mzc5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    resumeUrl: 'https://i.imgur.com/example-resume-3.png',
    summary: 'An innovative Product Manager with a strong technical background in AI and machine learning. Expert in defining product vision, strategy, and roadmap for data-driven products that solve real-world problems. Excels at bridging the gap between technical teams and business stakeholders.',
    skills: ['Product Management', 'Agile', 'Scrum', 'Roadmap Planning', 'AI/ML', 'Data Analysis', 'Python', 'SQL', 'JIRA'],
    experience: [
        { title: 'Product Manager, AI Platforms', company: 'FutureAI Corp', startDate: '2021', endDate: 'Present', description: 'Launched an AI-powered personalization engine that increased user engagement by 30%.', duration: '3 Years'},
        { title: 'Associate Product Manager', company: 'Data Insights LLC', startDate: '2018', endDate: '2021', description: 'Managed the product backlog and feature prioritization for a suite of analytics tools.', duration: '3 Years'}
    ],
    education: [
        { school: 'INSEAD', degree: 'MBA', field: 'Business Administration', duration: '2017 - 2018' },
        { school: 'American University of Sharjah', degree: 'B.S. in Computer Engineering', field: 'Computer Engineering', duration: '2013 - 2017' }
    ],
    visibility: { hideFromCompanies: false, workEmailOnly: false, isSubscribed: true }
  },
  {
    id: "4",
    name: 'David Chen',
    headline: 'Data Scientist | Predictive Analytics & Big Data',
    email: 'david.chen@example.com',
    phone: '+1 415-555-0101',
    location: 'New York, NY',
    country: 'USA',
    avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxtYW4lMjBwcm9mZXNzaW9uYWx8ZW58MHx8fHwxNzU4NTg3OTQ2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    resumeUrl: 'https://i.imgur.com/example-resume-4.png',
    summary: 'A meticulous Data Scientist with expertise in building and deploying machine learning models for predictive analytics. Experienced in working with large-scale datasets and distributed computing frameworks to extract actionable insights. Passionate about telling stories with data.',
    skills: ['Python', 'R', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'Spark', 'Hadoop', 'SQL', 'Tableau'],
    experience: [
        { title: 'Data Scientist', company: 'QuantumLeap Analytics', startDate: '2019', endDate: 'Present', description: 'Developed a fraud detection model that saved the company $2M annually.', duration: '5 Years'},
        { title: 'Junior Data Analyst', company: 'Statify Inc.', startDate: '2017', endDate: '2019', description: 'Created dashboards and reports to track key business metrics.', duration: '2 Years'}
    ],
    education: [
        { school: 'Columbia University', degree: 'M.S. in Data Science', field: 'Data Science', duration: '2015 - 2017' },
        { school: 'University of Toronto', degree: 'B.S. in Statistics', field: 'Statistics', duration: '2011 - 2015' }
    ],
    visibility: { hideFromCompanies: false, workEmailOnly: true, isSubscribed: true }
  },
  ...Array.from({ length: 46 }, (_, i) => {
    const id = (i + 5).toString();
    const firstNames = ["Liam", "Olivia", "Noah", "Emma", "Oliver", "Ava", "Elijah", "Charlotte", "William", "Sophia", "James", "Amelia", "Benjamin", "Isabella", "Lucas", "Mia", "Henry", "Evelyn", "Alexander", "Harper"];
    const lastNames = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin"];
    const name = `${firstNames[i % firstNames.length]} ${lastNames[i % lastNames.length]} ${i}`;
    const locations = ["London, UK", "Paris, France", "Berlin, Germany", "Sydney, Australia", "Singapore", "Toronto, Canada", "Mumbai, India"];
    const headlines = [
        "Full Stack Developer | React, Node.js, TypeScript",
        "Marketing Manager | Digital Strategy & Growth",
        "Cloud Architect | AWS & Azure Certified",
        "Graphic Designer | Branding & Visual Identity",
        "Mobile App Developer | iOS & Android",
        "DevOps Engineer | CI/CD & Automation",
        "Cybersecurity Analyst | Threat Detection & Response",
        "Business Analyst | Requirement Gathering & Process Improvement",
        "Content Strategist | SEO & Content Marketing",
        "Human Resources Manager | Talent Acquisition & Employee Relations"
    ];
    const allSkills = ["JavaScript", "React", "Node.js", "Python", "Java", "C#", "Ruby", "PHP", "Go", "Swift", "Kotlin", "TypeScript", "HTML", "CSS", "SQL", "NoSQL", "MongoDB", "PostgreSQL", "MySQL", "Docker", "Kubernetes", "AWS", "Azure", "GCP", "Terraform", "Ansible", "Jenkins", "Git", "JIRA", "Agile", "Scrum", "Figma", "Sketch", "Adobe Creative Suite", "Digital Marketing", "SEO", "SEM", "PPC", "Content Marketing", "Social Media Marketing", "Email Marketing", "Google Analytics", "Tableau", "Power BI", "Salesforce", "Zendesk", "HubSpot", "Microsoft Office"];

    const deterministicSkills = (count: number, startIndex: number) => {
        const selectedSkills = new Set<string>();
        let currentIndex = startIndex;
        while(selectedSkills.size < count) {
            selectedSkills.add(allSkills[currentIndex % allSkills.length]);
            currentIndex++;
        }
        return Array.from(selectedSkills);
    }
    
    return {
        id,
        name,
        headline: headlines[i % headlines.length],
        email: `${name.toLowerCase().replace(/ /g, '.')}@example.com`,
        phone: `+1 555-01${i.toString().padStart(2, '0')}`,
        location: locations[i % locations.length],
        country: locations[i % locations.length].split(', ')[1],
        avatarUrl: `https://picsum.photos/seed/${id}/400/400`,
        resumeUrl: `https://i.imgur.com/example-resume-1.png`,
        summary: `Highly motivated and results-driven professional with experience in ${headlines[i % headlines.length].split(' | ')[0]}. Seeking to leverage my skills and experience to contribute to a dynamic team.`,
        skills: deterministicSkills(5 + (i % 5), i * 5),
        experience: [
            { title: 'Senior Role', company: 'Tech Solutions Inc.', startDate: '2020', endDate: 'Present', description: 'Key achievements in a fast-paced environment.', duration: '4 Years' },
            { title: 'Junior Role', company: 'Startup Co.', startDate: '2018', endDate: '2020', description: 'Gained foundational experience.', duration: '2 Years' }
        ],
        education: [
            { school: 'State University', degree: 'B.Sc. in Computer Science', field: 'Computer Science', duration: '2014 - 2018' }
        ],
        visibility: { hideFromCompanies: false, workEmailOnly: false, isSubscribed: true }
    };
})
];

    
