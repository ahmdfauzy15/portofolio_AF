// data/data.js
export const personalData = {
  name: "Achmad Fauzy",
  title: "Systems & Business Analyst",
  email: "ahfauzy15@gmail.com",
  linkedin: "https://www.linkedin.com/in/achmad-fauzy-262878157/",
  github: "https://github.com/ahmdfauzy15",
  location: "Jakarta, Indonesia",
  cvLink: "https://drive.google.com/file/d/19WmJ2V1HQrfQM0NrcPslbf4tpfY7QUdK/view?usp=sharing",
  photo: "https://drive.google.com/file/d/1P2P5gjBMm4JuvsHz0PQgASMFcDiw1GiL/view?usp=sharing",
  about: "Results-driven Systems & Business Analyst and Informatics Engineering graduate with a strong track record of aligning business objectives with scalable IT solutions. Experienced in translating complex stakeholder requirements into robust technical specifications and developing high-performance web applications (Laravel, React, Next). Adept at integrating AI models, optimizing API architectures, and managing enterprise IT infrastructure to drive digital transformation and operational efficiency.",
  education: {
    university: "Trisakti University",
    degree: "Bachelor (S1) Informatika",
    gpa: "3.76 out of 4.00",
    year: "2021 - 2025",
    achievements: [
      "Full Scholarship Awarded as the Top Graduate of the Informatics Department",
      "Participate in the HIBAH DIKTI Project & Faculty Project"
    ]
  },
  experiences: [
    {
      title: "System & Business Analyst",
      company: "Otoritas Jasa Keuangan - DPDS",
      period: "Nov 2025 - Present",
      responsibilities: [
        "Prepared comprehensive User Requirement Documents (URD) T.0.1 and T.1.1 and supporting documentation as the primary reference for application development.",
        "Designed and developed the User Interface (UI) of OJK's Integrated Reporting System (IRS) using React.js and Tailwind CSS based on cross-unit business discussions.",
        "Conducted regulatory analysis and impact assessment (ANEV) by mapping relevant POJK and SEOJK regulations.",
        "Translated complex business, regulatory, and reporting requirements into detailed technical specifications, business process flows, and functional specifications.",
        "Conducted business process analysis and harmonization by developing a local AI solution using LLM and Retrieval-Augmented Generation (RAG).",
        "Analyzed and improved the APOLO data structure for quarterly publication reporting modules.",
        "Developed business and functional requirements for the automation of reporting delay-day calculations API.",
        "Conducted end-to-end User Acceptance Testing (UAT) to validate consistency across data structures, reporting templates, and client applications."
      ]
    },
    {
      title: "IT Service Desk Intern",
      company: "SD Guthrie Minamas Plantation",
      period: "Aug 2025 - Nov 2025",
      responsibilities: [
        "Provide technical support by analyzing and troubleshooting IT issues related to hardware, software, and network connectivity.",
        "Manage and resolve Microsoft Active Directory-related incidents, such as user account administration, access management, and policy enforcement.",
        "Collaborate with external vendors, including the Accenture team, to ensure timely and efficient resolution of IT infrastructure and security-related issues.",
        "Assist in maintaining and enforcing IT security protocols, ensuring compliance with internal policies and standards.",
        "Support the troubleshooting and maintenance of backend API servers developed."
      ]
    },
    {
      title: "Full Stack Developer & AI Integration",
      company: "HaloSani Project - Trisakti University",
      period: "Aug 2024 - Jun 2025",
      responsibilities: [
        "Developed a modular and responsive frontend using React.js with Tailwind CSS.",
        "Built a secure and scalable RESTful API using Laravel, supporting full CMS operations and JWT-based authentication.",
        "Managed project deployment on servers using DevOps practices.",
        "Designed and implemented OTP-based email authentication and password recovery via SMTP integration.",
        "Managed end-to-end integration of backend and frontend via Axios, ensuring fast and consistent data flow.",
        "Integrated AI chatbot using Ollama NLP model with 88% intent recognition accuracy to support mental health discussions."
      ]
    },
    {
      title: "Software Developer Intern",
      company: "CNN Indonesia",
      period: "2024",
      responsibilities: [
        "Developed responsive admin interface using CodeIgniter framework for Boutique Arsa website.",
        "Optimized communication efficiency by implementing background processes for SMTP email and WhatsApp notifications using CT Corp's RESTful API.",
        "Engineered and deployed system architecture for RAKERNAS KEMENKES event including coupon lottery website.",
        "Developed IORA application using Ionic framework and deployed to Google Play Store.",
        "Created REST APIs for CT ARSA event notification feature using cloud messaging concept."
      ]
    },
    {
      title: "Capstone Project Leader",
      company: "RevoU",
      period: "Aug 2023 - Jan 2024",
      responsibilities: [
        "Obtaining analysis results from appropriate raw data so that insights and recommendations can be implemented.",
        "Created a RESTful API program for post and get API so that it can be fetched on the front end.",
        "Coordinate the team regarding the requirements needed from the news portal, organize the web workflow.",
        "Deployment on the backend using Railway and frontend using GitHub.io.",
        "Reduced 0.2% Hotel Cancellation Rate Over 6 Months."
      ]
    },
    {
      title: "Software Developer (Freelance)",
      company: "Hibah DIKTI Project - Universitas Trisakti",
      period: "Mar 2022 - Dec 2022",
      responsibilities: [
        "Developed an Android-based digital handwriting recognition system for identity verification.",
        "Implemented Support Vector Machine (SVM) for handwriting classification and feature selection using Fisher Score.",
        "Achieved best model accuracy of 56% through feature optimization and parameter tuning.",
        "Improved UI design and application responsiveness."
      ]
    }
  ],
  skills: {
    softSkills: ["Teamwork", "Leadership", "Analytical Thinking", "Adaptability", "Public Speaking", "Problem Solving", "Remote Teamwork"],
    technologies: ["Git", "Vercel", "Figma", "Postman", "Docker", "Kubernetes", "Tableau", "Android Studio"],
    webProgramming: ["HTML", "CSS", "PHP", "JavaScript", "Python", "Java", "React.js", "Next.js", "Laravel", "CodeIgniter"],
    aiIntegration: ["Natural Language Processing (NLP)", "Ollama Model", "Retrieval-Augmented Generation (RAG)", "LLM"],
    android: ["Java", "Kotlin", "TypeScript", "SCSS", "Ionic Framework"],
    database: ["MySQL", "MongoDB", "PostgreSQL", "Apache Kafka"],
    dataAnalyst: ["Python", "R", "Looker Studio"],
    languages: ["Bahasa Indonesia (Native)", "English (Fluent)"]
  }
};

// Technologies for Projects section
export const technologies = [
  { name: "React.js", icon: "⚛️" },
  { name: "Node.js", icon: "🟢" },
  { name: "CodeIgniter", icon: "🔥" },
  { name: "MySQL", icon: "🐬" },
  { name: "Next.js", icon: "▲" },
  { name: "Tailwind CSS", icon: "🎨" },
  { name: "Laravel", icon: "⚡" },
  { name: "Ionic", icon: "📱" },
  { name: "Docker", icon: "🐳" },
  { name: "Python", icon: "🐍" }
];

// Projects data - diperbarui dengan gambar yang lebih baik
export const projects = [
  {
    name: "OJK Integrated Reporting System (IRS)",
    description: "Designed and developed the User Interface (UI) of OJK's Integrated Reporting System as a Single Gateway for regulatory reporting, supporting integration with APOLO, e-Reporting, and SIPINA. Built with React.js and Tailwind CSS.",
    tags: [
      { name: "#React.js", color: "text-blue-400" },
      { name: "#TailwindCSS", color: "text-cyan-400" },
      { name: "#UI/UX", color: "text-purple-400" }
    ],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop",
    demo: "#"
  },
  {
    name: "AI-Powered Business Process Analysis",
    description: "Developed a local AI solution using Large Language Models (LLM) and Retrieval-Augmented Generation (RAG) for business process analysis and harmonization between OJK business processes and internal management.",
    tags: [
      { name: "#LLM", color: "text-green-400" },
      { name: "#RAG", color: "text-yellow-400" },
      { name: "#AI", color: "text-purple-400" }
    ],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=500&fit=crop",
    demo: "#"
  },
  {
    name: "University Project - Digital Signature",
    description: "Developed an Android-based digital handwriting recognition system for identity verification using Support Vector Machine (SVM) for handwriting classification and feature selection using Fisher Score.",
    tags: [
      { name: "#Python", color: "text-blue-400" },
      { name: "#SVM", color: "text-pink-400" },
      { name: "#Android", color: "text-green-400" }
    ],
    image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=800&h=500&fit=crop",
    demo: "https://sites.google.com/view/af-profile/my-official-project"
  },
  {
    name: "Data Analyst - Hotel Cancellation Analysis",
    description: "RevoU Capstone Project - Reduced 0.2% Hotel Cancellation Rate Over 6 Months. Obtained analysis results from raw data to generate implementable insights and recommendations.",
    tags: [
      { name: "#Python", color: "text-yellow-400" },
      { name: "#Looker Studio", color: "text-blue-400" },
      { name: "#Big Data", color: "text-purple-400" }
    ],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop",
    demo: "https://drive.google.com/file/d/1htrS--2RS6zEeeYbJHUgUbBvLXuT3hTr/view?usp=sharing"
  },
  {
    name: "NEWS RESTful API Website",
    description: "Created a latest news website using HTML, CSS, JS, Node JS for the server, Express JS for the API, and MySQL relational database.",
    tags: [
      { name: "#Node.js", color: "text-green-400" },
      { name: "#Express.js", color: "text-gray-400" },
      { name: "#MySQL", color: "text-blue-400" }
    ],
    image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&h=500&fit=crop",
    demo: "https://linktr.ee/justaf"
  },
  {
    name: "CNN Indonesia - Web Development",
    description: "Software Developer at CNN Indonesia - Designed, developed, and maintained web applications using CodeIgniter, Ionic Framework, and Laravel.",
    tags: [
      { name: "#CodeIgniter", color: "text-red-400" },
      { name: "#Ionic", color: "text-blue-400" },
      { name: "#Laravel", color: "text-red-400" }
    ],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
    demo: "https://drive.google.com/file/d/1JRgOsU4EkbonUDiVu1YjJLVKZ3FLbZQW/view"
  },
  {
    name: "ERP System Testing & Documentation",
    description: "Ensured system functionality, performance, and security met defined standards. Created detailed documentation related to testing processes and results.",
    tags: [
      { name: "#ERP", color: "text-blue-400" },
      { name: "#Next.js", color: "text-black-400" },
      { name: "#Testing", color: "text-green-400" }
    ],
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&h=500&fit=crop",
    demo: "https://indomonang-documentation.vercel.app/doc/Vm0wd2QyVkZOVWhTV0d4V1YwZG9WbFl3Wkc5WFZsbDNXa1pPVlUxV2NIcFhhMk0xVmpBeFdHVkdXbFpOYWtFeFdWZDRTMk14V25GVWJHUk9ZV3RhU1ZkV1ZtRlRNbEpYVW01T2FGSnRVbkJXTUZwSFRURmFkR05GWkZwV01VcFlWVzAxUzFsV1NuUmhSemxWVm14d00xcFdXbXRYUjFKSVVteG9hVlpzY0VsV2EyTXhVekpHVjFOdVVsWmlhMHBZV1ZSR1lWbFdVbGhsUjBaWFlrZFNlVll5ZUVOV01rVjNZMFpTVjFaV2NGTmFSRVpEVld4Q1ZVMUVNRDA9"
  },
  {
    name: "HaloSani - Mental Health AI Chatbot",
    description: "Developed dynamic and responsive frontend interfaces using React.js and Next.js. Integrated AI chatbot using Ollama NLP model with 88% intent recognition accuracy.",
    tags: [
      { name: "#React", color: "text-blue-400" },
      { name: "#Next.js", color: "text-black-400" },
      { name: "#AI", color: "text-purple-400" }
    ],
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=500&fit=crop",
    demo: "https://drive.google.com/drive/folders/1t4e0E1deQB1rsmiDkPQEsqrnGa2MMpv3?usp=sharing"
  }
];