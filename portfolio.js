export const greetings = {
  name: "Pablo Parra",
  title: "Hi, I'm Pablo",
  role: "Full-Stack Developer",
  description:
    "Over five years building data-intensive apps with React, Next.js and Python: real-time pipelines, dashboards, client portals and React Native mobile apps. AI-assisted development is part of my everyday workflow.",
  resumeLink:
    "https://drive.google.com/file/d/1K6GszpuSxLUAaNuwhwYHmkP4h4-kMgeD/view?usp=sharing",
  email: "pparrita2001@gmail.com",
};

export const openSource = {
  githubUserName: "PablOParra",
};

export const contact = {};

export const socialLinks = {
  linkedin: "https://www.linkedin.com/in/pablo-parra-bcn/",
  github: "https://github.com/Pabl0Parra",
};

export const skillsSection = {
  title: "What I do",
  subTitle:
    "FULL-STACK DEVELOPER: FROM DATA ACQUISITION AND APIS TO WEB AND MOBILE INTERFACES",
  data: [
    {
      title: "Front End Development",
      lottieAnimationFile: "/lottie/skills/frontendLottie.json",
      skills: [
        "⚡ Building responsive Single-Page-Apps (SPA's) & PWA in React.js",
        "⚡ Building responsive static websites using Next.js",
        "⚡ Building responsive Single-Page-Apps (SPA's) & PWA in Vue.js",
        "⚡ Building apps for mobile devices using React Native",
      ],
      softwareSkills: [
        {
          skillName: "Reactjs",
          fontAwesomeClassname: "logos:react",
        },
        {
          skillName: "Nextjs",
          fontAwesomeClassname: "vscode-icons:file-type-light-next",
        },
        {
          skillName: "TypeScript",
          fontAwesomeClassname: "logos:typescript-icon",
        },
        {
          skillName: "JavaScript",
          fontAwesomeClassname: "logos:javascript",
        },
        {
          skillName: "React Native",
          fontAwesomeClassname: "tabler:brand-react-native",
        },
        {
          skillName: "Redux",
          fontAwesomeClassname: "logos:redux",
        },
        {
          skillName: "Vue",
          fontAwesomeClassname: "logos:vue",
        },
        {
          skillName: "HTML-5",
          fontAwesomeClassname: "vscode-icons:file-type-html",
        },
        {
          skillName: "CSS-3",
          fontAwesomeClassname: "vscode-icons:file-type-css",
        },
        {
          skillName: "Nuxtjs",
          fontAwesomeClassname: "logos:nuxt",
        },
        {
          skillName: "NPM",
          fontAwesomeClassname: "logos:npm",
        },
      ],
    },
    {
      title: "Backend & Data",
      lottieAnimationFile: "/lottie/skills/cloudinfra.json",
      skills: [
        "⚡ Near-real-time data acquisition and processing pipelines",
        "⚡ REST APIs and services with Node.js and Python",
        "⚡ Relational databases (MySQL, PostgreSQL) and cloud backends",
        "⚡ CI/CD pipelines for automated testing & deployment",
      ],
      softwareSkills: [
        {
          skillName: "Node.js",
          fontAwesomeClassname: "logos:nodejs-icon",
        },
        {
          skillName: "Python",
          fontAwesomeClassname: "logos:python",
        },
        {
          skillName: "MySQL",
          fontAwesomeClassname: "logos:mysql-icon",
        },
        {
          skillName: "Firebase",
          fontAwesomeClassname: "logos:firebase",
        },
        {
          skillName: "Supabase",
          fontAwesomeClassname: "logos:supabase",
        },
        {
          skillName: "Heroku",
          fontAwesomeClassname: "logos:heroku-icon",
        },
        {
          skillName: "PostgreSQL",
          fontAwesomeClassname: "logos:postgresql",
        },
        {
          skillName: "Github",
          fontAwesomeClassname: "akar-icons:github-fill",
        },
        {
          skillName: "Docker",
          fontAwesomeClassname: "logos:docker-icon",
        },
        {
          skillName: "Github Actions",
          fontAwesomeClassname: "logos:github-actions",
        },
        {
          skillName: "Cloudinary",
          fontAwesomeClassname: "logos:cloudinary",
        },
        {
          skillName: "Postman",
          fontAwesomeClassname: "logos:postman",
        },
      ],
    },
    {
      title: "AI-Native Workflow",
      animation: "ai-loop",
      skills: [
        "⚡ AI coding agents as part of the daily engineering loop",
        "⚡ Faster prototyping, testing and code review without lowering the quality bar",
        "⚡ Prompt and context engineering for reliable results",
      ],
      softwareSkills: [
        { skillName: "Claude Code", fontAwesomeClassname: "logos:claude-icon" },
        { skillName: "Codex / OpenAI", fontAwesomeClassname: "logos:openai-icon" },
        { skillName: "GitHub Copilot", fontAwesomeClassname: "logos:github-copilot" },
        { skillName: "Cursor", fontAwesomeClassname: "simple-icons:cursor" },
        { skillName: "Windsurf", fontAwesomeClassname: "simple-icons:windsurf" },
        { skillName: "Gemini", fontAwesomeClassname: "simple-icons:googlegemini" },
        { skillName: "Mistral", fontAwesomeClassname: "logos:mistral-ai-icon" },
        { skillName: "DeepSeek", fontAwesomeClassname: "simple-icons:deepseek" },
        { skillName: "Perplexity", fontAwesomeClassname: "simple-icons:perplexity" },
        { skillName: "Hugging Face", fontAwesomeClassname: "logos:hugging-face-icon" },
        { skillName: "LangChain", fontAwesomeClassname: "simple-icons:langchain" },
        { skillName: "Ollama", fontAwesomeClassname: "logos:ollama" },
        { skillName: "MCP", fontAwesomeClassname: "simple-icons:modelcontextprotocol" },
        { skillName: "n8n", fontAwesomeClassname: "simple-icons:n8n" },
      ],
    },
  ],
};
export const SkillBars = [
  {
    Stack: "Frontend/Design",
    progressPercentage: "100",
  },
  {
    Stack: "Backend",
    progressPercentage: "60",
  },
  {
    Language: "Spanish",
    progressPercentage: "100",
  },
  {
    Language: "English",
    progressPercentage: "100",
  },
];

// Timelines and order match the CV (Pablo-Parra-CV.pdf).
export const educationInfo = [
  {
    schoolName: "Georgia Piedmont Technical College, Atlanta (USA)",
    subHeader: "Associate Degree in Computer Programming",
    duration: "2000 – 2003",
    desc: "Developed programming & analytical skills.",
    grade: "Grade A",
    descBullets: [
      "Spent considerable time testing applications and programs and correcting coding errors.",
      "Install, troubleshoot, and maintain information and computer systems",
    ],
  },
  {
    schoolName: "Google",
    subHeader: "Google IT Support Professional Certificate",
    duration: "Dec 2021",
    desc: "Professional certificate covering troubleshooting, networking, operating systems, system administration and IT security.",
    descBullets: [],
  },
  {
    schoolName: "Ironhack",
    subHeader: "Frontend Vue Developer",
    duration: "Oct 2020",
    desc: "A very condensed, immersive education program in which I've learned Vue framework.",
    grade: "Grade A",
    descBullets: [
      "Learnt correct use of Vue, Pinia and Supabase",
      "Build apps with Vue",
      "Deploy those apps",
    ],
  },
  {
    schoolName: "IT Academy - Barcelona Activa",
    subHeader: "Frontend React Developer",
    duration: "Jul 2020",
    desc: "Condensed, immersive education program in which I've learned React framework.",
    grade: "Grade A",
    descBullets: [
      "Learnt correct use of ES6, CSS, React, React Hooks, Redux & Firebase",
      "Mantain clean & organized projects",
      "Correct deployment on Netlify, Heroku & Vercel ",
    ],
  },
];

export const experience = [
  {
    role: "Full-Stack Developer",
    company: "Eolos",
    url: "https://www.eolos.com",
    date: "2021 – Present",
    desc: "Full-stack development of the data platform and internal tools behind a worldwide fleet of buoys.",
    descBullets: [
      "Monitoring of a fleet of 40 buoys deployed worldwide, with live dashboards for the operations team.",
      "Data pipelines that acquire, process and deliver buoy data in near real time to internal scientists and clients.",
      "Administrative client web portal where clients access and visualise their data.",
      "Internal operations-documentation platform, backed by a database, replacing numerous spreadsheets.",
      "Internal mobile app for reporting operations and incidents, with photos, from offshore.",
    ],
  },
  {
    role: "Maitre'D",
    company: "Hotel Olivia Balmes",
    companylogo:
      "https://res.cloudinary.com/dcwx2biey/image/upload/v1665995215/olivia_tfqxuj.png",
    date: "2017 – 2021",
    desc: "I worked as F&B Manager at a 4*S in downtown Barcelona. My duties included managing the department staff, organizing every event & the different outlets, such as the restaurant, the pool bar & room service.",
  },
  {
    role: "Conference Banqueting Supervisor",
    company: "Hilton Hotels & Resorts",
    companylogo:
      "https://res.cloudinary.com/dcwx2biey/image/upload/v1665996103/hilton_vrljfk.png",
    date: "2013 – 2016",
    desc: "Worked as a banqueting supervisor, my duties included organizing every event & meeting at one of the busiest conference hotels in Barcelona.",
  },
  {
    role: "Bar Manager",
    company: "Seabourn Cruise Line",
    companylogo:
      "https://res.cloudinary.com/dcwx2biey/image/upload/v1665996549/seabourn_avr6wx.jpg",
    date: "2011 – 2013",
    desc: "Worked as bar manager for one of the best cruise ships in the world. My duties included managing all the bar outlets as well as the staff and dealing with any issue during the service",
  },
  {
    role: "Bar Manager",
    company: "Haven Lounge",
    companylogo:
      "https://res.cloudinary.com/dcwx2biey/image/upload/v1665996734/haven_wpo1qf.jpg",
    date: "2008 – 2010",
    desc: "Worked as bar manager at a exclusive bar lounge in Miami Beach, my duties included ordering and receiving of stock, managing the staff & schedules, as well as overseeing the normal functioning of the business",
  },
];

// Described at a high level only: no code, screenshots,
// client names or internal URLs. Stacks to be confirmed from Gitea.
export const professionalProjects = [
  {
    name: "GOps",
    featured: true,
    desc: "Operations platform for a floating LiDAR buoy fleet that replaced a sprawl of spreadsheets: how each unit should be configured, and what was actually installed.",
    highlights: [
      "Versioned Config Books per project",
      "As Built records of every component, operation by operation",
      "Side-by-side comparison with the previous operation",
      "Serial-number traceability and role-based access",
    ],
    video: {
      src: "/video/gops.mp4",
      poster: "/video/gops-poster.jpg",
    },
    images: [
      { label: "Sign-in", src: "/img/projects/gops-login.jpg" },
    ],
    stack: ["React", "TypeScript", "Vite", "MUI", "TanStack Query", "Zustand", "React Router", "Python", "Flask", "MySQL"],
  },
  {
    name: "Sailors App",
    featured: true,
    link: "https://rt.eolosconnect.com/",
    desc: "Public web app where sailors check live sea and weather conditions from offshore buoys, on a map or as charts of the recent history.",
    highlights: [
      "Live buoy readings on a satellite map",
      "Interactive wave and wind charts",
      "Light and dark themes, localised interface",
      "Responsive, with separate map and data views on mobile",
    ],
    video: {
      src: "/video/sailors-app.mp4",
      poster: "/video/sailors-app-poster.jpg",
    },
    images: [
      { label: "Data", src: "/img/projects/sailors-app-data.jpg" },
      { label: "Charts", src: "/img/projects/sailors-app-charts.jpg" },
      { label: "Dark mode", src: "/img/projects/sailors-app-dark.jpg" },
    ],
    stack: ["React", "Google Maps API", "ApexCharts", "Axios"],
  },
  {
    name: "USV Poniente Dashboard",
    featured: true,
    desc: "Near-real-time dashboard for an uncrewed surface vessel carrying a floating LiDAR, fed by a ROS 2 backend on board.",
    highlights: [
      "LiDAR wind speeds by height, drawn as a cone",
      "Wave and navigation charts",
      "Status lights for vessel, LiDAR and drone",
      "ROS 2 sensor nodes, mission state machine and Flask API",
    ],
    images: [
      { label: "Dashboard", src: "/img/projects/usv-dashboard.jpg", aspect: "1920 / 988" },
    ],
    stack: ["React", "Vite", "Tailwind", "Chart.js", "Redux Toolkit", "ROS 2", "Python", "Flask"],
  },
  {
    name: "DayGate · Buoy Data Readiness Engine",
    featured: true,
    desc: "Detects when a buoy's day of data is complete and commits it only after processing succeeds, making data ready 7 to 8 hours sooner. Failed runs retry automatically.",
    highlights: [
      "Time gate plus per-sensor completeness check",
      "Two-phase commit: nothing is marked done until processing succeeds",
      "Robust to clock drift and half-written files",
      "Multi-machine safe, covered by 106 tests",
    ],
    images: [
      { label: "How it works", src: "/img/projects/daygate-diagram.svg" },
    ],
    stack: ["Python", "pytest", "Windows batch", "CSV state"],
  },
  {
    name: "Acceptance Test",
    featured: true,
    desc: "Desktop app that signs off each floating LiDAR buoy: it checks every subsystem's data against acceptance limits and produces a signed PDF report.",
    highlights: [
      "Factory, port and site tests (FAT, PAT, SAT) in one tool",
      "Colour-coded checks for every sensor and the power system",
      "Position and heading cross-checks",
      "One-click signed PDF report",
    ],
    video: {
      src: "/video/eat.mp4",
      poster: "/video/eat-poster.jpg",
    },
    images: [
      { label: "Energy", src: "/img/projects/eat-energy.jpg" },
    ],
    stack: ["Python", "PyQt5", "pandas", "ReportLab", "pyproj", "PyInstaller"],
  },
  {
    name: "VisionLog",
    featured: true,
    desc: "Offline Android app that guides field technicians through the photo documentation of every buoy operation and exports a branded PDF report.",
    highlights: [
      "Step-by-step capture with a reference photo and HSE note",
      "Each photo checked against its reference before it is accepted",
      "Operation, Incidence and ExWorks workflows across 7 equipment packages",
      "Photos and PDF report exported together in one tap",
    ],
    video: {
      src: "/video/visionlog.mp4",
      poster: "/video/visionlog-poster.jpg",
    },
    stack: ["React Native", "Expo", "TypeScript", "Reanimated", "Jest", "Maestro"],
  },
  {
    name: "RefSync · Photo Procedure Extractor",
    featured: true,
    desc: "Turns the photo procedure PDFs into the data VisionLog runs on: it reads each procedure's requirements table and figures, then generates the JSON, WebP reference images and TypeScript image map the app loads.",
    highlights: [
      "Document profile detected per procedure: FLS200, Mooring, ExWorks",
      "Each figure matched to its caption and converted to WebP",
      "Batch runs staged and promoted all or nothing, with rollback",
      "Covered by 267 automated tests",
    ],
    images: [
      { label: "How it works", src: "/img/projects/pdf-extractor-diagram.svg" },
    ],
    stack: ["Python", "pdfplumber", "PyMuPDF", "Pillow", "pytest"],
  },
  {
    name: "Buoy Fleet Monitoring",
    desc: "Monitoring of a fleet of 40 buoys deployed worldwide. Live dashboards give the operations team visibility of every unit's status and data flow.",
    stack: [],
  },
  {
    name: "Near-Real-Time Data Pipeline",
    desc: "Acquires buoy data from around the world, processes it in near real time and delivers it to internal scientists and to clients.",
    stack: [],
  },
  {
    name: "Client Data Portal",
    desc: "Administrative web portal where clients access, explore and visualise the data collected by their buoys.",
    stack: [],
  },
];

export const projects = [
  {
    name: "RawCut",
    image: "/img/projects/rawcut.jpg",
    desc: "Movie and TV recommendation app for iOS and Android: discover titles through TMDb, keep favourites and a watchlist, and send friends recommendations they can rate and discuss in real time. Made with React Native, Expo, TypeScript, Supabase & Zustand.",
    github: "https://github.com/Pabl0Parra/RawCut",
    link: "https://pabl0parra.github.io/RawCut/",
  },
  {
    name: "ImageScout",
    image: "/img/projects/imagescout.jpg",
    desc: "Windows image launcher: Google Images search in tabs, an offline Vault and on-device background removal. Made with Electron, React & Vite.",
    github: "https://github.com/Pabl0Parra/ImageScout",
  },
  {
    name: "inVoice",
    image: "/img/projects/invoice.jpg",
    desc: "Invoice generator you fill in by voice, with a live preview and one-click PDF in English or Spanish. Made with React 19, TypeScript & react-pdf.",
    github: "https://github.com/Pabl0Parra/inVoice",
    link: "https://unrivaled-douhua-f49889.netlify.app/",
  },
  {
    name: "JobMatch",
    image:
      "https://res.cloudinary.com/dcwx2biey/image/upload/v1677687347/login_ccir9u.jpg",
    desc: "This is the landing page for JobMatch, a job search app that I've developed with React Native & Firebase. The apk is available on the landing page.",
    github: "https://github.com/Pabl0Parra/JobMatch",
    link: "https://getjobmatch.netlify.app/",
  },
  {
    name: "Taifa Clothing Line",
    image:
      "https://res.cloudinary.com/dcwx2biey/image/upload/v1666086228/taifa_xnsazv.png",
    desc: "Complete e-commerce site that I built with React 18, Redux, NextJs, Firebase & payment with Stripe.",
    github: "https://github.com/Pabl0Parra/En_Ascuas_Forja",
    link: "https://papaya-griffin-a2aefa.netlify.app/",
  },
  {
    name: "Netflix Clone",
    image:
      "https://res.cloudinary.com/dcwx2biey/image/upload/v1672730318/mini-portal_ibebql.png",
    desc: "Netflix clone made with React 18, TypeScript, Redux, MUI & Framer Motion.",
    github: "https://github.com/Pabl0Parra/Netflix-clone-React-Typescript",
    link: "http://pabl0parra-netflix-clone.netlify.app/",
  },
  {
    name: "Drag-and-drop ToDo App",
    image:
      "https://res.cloudinary.com/dcwx2biey/image/upload/v1667902197/dndtodo_efl2lh.png",
    desc: "Drag-and-drop todos, made with React, Zustand, UUID & react-beautiful-dnd.",
    github: "https://github.com/Pabl0Parra/Drag-and-drop-ToDo-App-ReactJs",
    link: "https://tododragdrop.vercel.app/",
  },
  {
    name: "KingsLeague with Midudev",
    image:
      "https://res.cloudinary.com/dcwx2biey/image/upload/v1673346090/kings-league_lgguww.png",
    desc: "An improved open source version of the KingsLeague official site. This project became global trend in Github with more than 1.3k stars in less than 3 days. Made with Astro, Tailwind, NodeJs, Hono, Cloudfare Workers, Cherry & Vitest.",
    github: "https://github.com/Pabl0Parra/kings-league-project/",
    link: "https://kingsleague.dev/",
  },
  {
    name: "AdCast landing page",
    image:
      "https://res.cloudinary.com/dcwx2biey/image/upload/v1673349166/ads_ddjo9r.png",
    desc: "Landing page made in Framer Motion for an ads-cast product that I'm working on",
    github: "https://github.com/Pabl0Parra/ADScast",
    link: "https://adscast.framer.website/",
  },
  {
    name: "Text-to-speech",
    image:
      "https://res.cloudinary.com/dcwx2biey/image/upload/v1667472833/readyourtext_a2mmca.png",
    desc: "Where the highlighted text speaks, made with React & Web Speech API",
    github: "https://github.com/Pabl0Parra/TEXT-TO-SPEECH",
    link: "https://readyourtext.vercel.app/",
  },
  {
    name: "Budget App",
    image:
      "https://res.cloudinary.com/dcwx2biey/image/upload/v1666080640/budget_hfuijz.png",
    desc: "With Budget App, it's easy to find the cost of building a website, made with React",
    github: "https://github.com/Pabl0Parra/Budget_App_React_v3",
    link: "https://budgetapp-mu.vercel.app/BudgetApp?webSite=true&seo=true&google=false&pages=4&languages=1&budgetName=Mustang&userName=Pablo",
  },
  {
    name: "Whale Done App",
    image:
      "https://res.cloudinary.com/dcwx2biey/image/upload/v1666030458/TODO_v00fet.png",
    desc: "Keep all your task under one place, a ToDo app with Vue, Pinia, Supabase & Tailwind",
    github: "https://github.com/Pabl0Parra/ToDo-App-Vue3-Pinia-Supabase",
    link: "https://2-do.vercel.app/",
  },
  {
    name: "Ferrari mockup Shop",
    image:
      "https://res.cloudinary.com/dcwx2biey/image/upload/v1666815965/ferrariApp_ecb4ys.png",
    desc: "A car shop made with React Vite",
    github: "https://github.com/Pabl0Parra/Ferrari-Mockup-Shop",
    link: "https://ferrarislamina.netlify.app",
  },
  {
    name: "Star Wars Website Clone",
    image:
      "https://res.cloudinary.com/dcwx2biey/image/upload/v1666086579/StarWars_zwskie.png",
    desc: "A clone of the Star Wars site made with React",
    github: "https://github.com/Pabl0Parra/STAR-WARS-REACT-API",
  },
  {
    name: "Circle Agency Static Website",
    image:
      "https://res.cloudinary.com/dcwx2biey/image/upload/v1666082309/circle_rjmhqc.png",
    desc: "A clone of a static website with pure CSS & HTML5",
    github:
      "https://github.com/Pabl0Parra/Circle-Marketing-Site",
    link: "https://mycircle-agency.netlify.app/",
  },
];

export const seoData = {
  title: "Pablo Parra",
  description:
    "Pablo Parra, Full-Stack Developer in Barcelona. Data platforms, dashboards and web and mobile apps, with an AI-native workflow.",
  author: "Pablo Parra",
  image:
    "https://res.cloudinary.com/dcwx2biey/image/upload/v1666023390/github-pic_wgnovp.jpg",
  url: "https://pabloparra.vercel.app",
  keywords: [
    "Pablo",
    "Pablo Parra",
    "Pabl0Parra",
    "Portfolio",
    "Pablo Portfolio ",
    "Pablo Parra Portfolio",
    "porfolio",
    "full-stack developer",
    "fullstack",
    "frontend developer",
    "frontend",
    "developer",
  ],
};
