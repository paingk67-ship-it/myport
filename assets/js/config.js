/* =====================================================================
   config.js  —  Content အားလုံးကို ဒီဖိုင်တစ်ခုတည်းမှာ ပြင်ပါ။
   Edit ONLY this file for content. Empty "" values hide their button.
   ===================================================================== */
const SITE = {
  name: "Paing Min Khant",
  headline: "Designing & Building Digital Experiences.",
  intro:
    "I'm Paing Min Khant, an ICT undergraduate passionate about frontend development and software engineering. I enjoy transforming ideas into functional, responsive, and user-friendly digital experiences.",
  statement:
    "Focused on creating meaningful web experiences through clean code, thoughtful design, and continuous learning.",
  titles: ["Frontend Developer", "Software & Web Developer"],
  location: "Bangkok, Thailand",
  heroTech: ["React", "JavaScript", "Tailwind CSS", "Laravel", "Python"],

  // Profile photo shown in the hero frame. A local copy can live in assets/images/.
  photo: "https://i.postimg.cc/TPqHc7ST/kopaing.jpg",
  photoAlt: "Portrait of Paing Min Khant",
  chips: [
    { label: "Focus", value: "Frontend Development" },
    { label: "Based in", value: "Bangkok, Thailand" },
  ],

  // Availability badge (set show:false to hide)
  availability: { show: true, text: "Seeking a Frontend Developer internship" },

  // ---- Links ----
  github: "https://github.com/paingk67-ship-it",
  linkedin: "https://www.linkedin.com/in/pai-min-khant-64123144a",
  email: "martian.pi4@gmail.com",
  resume: "assets/resume/Paing-Min-Khant-CV.pdf",

  // ---- About ----
  aboutLead:
    "I turn ideas into responsive, accessible interfaces, and I understand the backend and data that sit behind them.",
  about: [
    "I'm studying for a BSc in Information and Communication Technology at Rangsit University International College in Bangkok. My main interest is frontend development: turning designs into responsive interfaces with React, JavaScript, Tailwind CSS and Bootstrap.",
    "Through academic and personal projects I have also worked on the other side of the stack: Laravel and PHP applications, REST APIs, MySQL and SQL databases, and Python projects involving machine learning. That background helps me build interfaces that fit well with the systems behind them.",
    "I work in team projects using Git and GitHub, and I am always looking for ways to improve the quality of my code and the usability of what I build.",
  ],
  aboutFacts: [
    { label: "Education", value: "BSc in ICT, Rangsit University International College" },
    { label: "Graduation", value: "Expected 2027" },
    { label: "Focus", value: "Frontend Development" },
    { label: "Location", value: "Bangkok, Thailand" },
  ],
  objective:
    "To develop practical software engineering experience, strengthen my frontend development expertise, and contribute to building useful, accessible, and user-centered digital products.",

  // ---- Skills (no percentages; edit freely) ----
  skills: [
    { category: "Frontend Development",
      items: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Tailwind CSS", "Bootstrap", "Vite", "Responsive Web Design"] },
    { category: "Backend Development",
      items: ["PHP", "Laravel MVC", "Python", "REST API Integration"] },
    { category: "Database",
      items: ["MySQL", "SQL", "Database Design Fundamentals"] },
    { category: "Development Tools",
      items: ["Git", "GitHub", "GitLab", "Visual Studio Code", "Figma", "Docker Fundamentals"] },
  ],

  // ---- Projects ----
  // RULE: only ONE project should have liveDemo filled in.
  // Currently the Live Demo slot is RSU Lost and Found (as you told me).
  // To make FitBot the live one instead: move the URL to FitBot's liveDemo.
  // Project cards use text and tags only; no project screenshots are rendered.
  projects: [
    {
      name: "FitBot",
      category: "Frontend",
      featured: true,
      description: "An interactive fitness web application designed to provide fitness-related assistance and personalized workout experiences.",
      tech: ["React", "Vite", "Tailwind CSS", "JavaScript"],
      highlights: [
        "Responsive single-page application with modular React components",
        "Interactive user workflows with mobile-first layouts across screen sizes",
        "Fast client-side bundling with Vite",
      ],
      liveDemo: "",
      repo: "https://github.com/nandamyoh05/Fitbit",
      details: "",
    },
    {
      name: "RSU Lost and Found System",
      category: "Full-stack",
      description: "A campus lost-and-found management platform that connects students with recovered belongings.",
      tech: ["Laravel MVC", "PHP", "MySQL", "Bootstrap"],
      highlights: [
        "MVC routing and relational database migrations",
        "Item reporting, search filtering and claim verification workflows",
      ],
      liveDemo: "",   // <-- put the deployed RSU Lost and Found URL here
      repo: "https://github.com/paingk67-ship-it/RSU_lostNfound",
      details: "",
    },
    {
      name: "Food Quality Check System",
      category: "Full-stack",
      description: "A food inspection and quality tracking platform.",
      tech: ["PHP", "REST API", "Docker", "SQL"],
      highlights: [
        "Structured quality check forms with result logging",
        "Documented API endpoints",
        "Containerised with Docker for consistent environments",
      ],
      liveDemo: "",
      repo: "https://github.com/paingk67-ship-it/Food_Quality_Check_System",
      details: "",
    },
    {
      name: "Restaurant Customer Loyalty API",
      category: "Data & AI",
      description: "A customer retention prediction and simulation project (ICT338 group project).",
      tech: ["Python", "Deep Learning", "Neural Networks", "ABMS"],
      highlights: [
        "API service combining neural network models with agent-based modeling simulations",
        "REST endpoints and prediction pipelines for loyalty scoring",
      ],
      liveDemo: "",
      repo: "https://github.com/paingk67-ship-it/customerloyality_api_integration",
      details: "",
    },
    {
      name: "Data-Driven Value Shoe Assessment",
      category: "Data & AI",
      description: "A data analytics project evaluating price-performance relationships of running shoes.",
      tech: ["Python", "Machine Learning", "PCA", "K-Means"],
      highlights: [
        "K-Means clustering, PCA and feature importance modeling",
        "Visual insights comparing energy return and cost efficiency",
      ],
      liveDemo: "",
      repo: "https://github.com/paingk67-ship-it/team404-running_shoe",
      details: "",
    },
    {
      name: "NetSight Network Monitoring",
      category: "Networking",
      description: "A network monitoring dashboard for viewing the status of network devices.",
      tech: ["Network Monitoring", "Web Dashboard"],
      highlights: ["Dashboard-style view of monitored network information"],
      liveDemo: "",
      repo: "",
      details: "https://netsight-network-mon-lhd8.bolt.host",
    },
  ],

  // ---- Experience & Education (add new items at the top) ----
  timeline: [
    { period: "2024 – 2026 (expected graduation 2027)", title: "BSc in Information and Communication Technology",
      place: "Rangsit University International College, Bangkok, Thailand",
      text: "Coursework and projects across web development, REST APIs, databases and data analysis, including the ICT338 REST API group project." },
    { period: "Rangsit University", title: "Hackathon and Team Competition Participant",
      place: "Team competitions",
      text: "Worked in cross-functional teams to deliver working prototypes within tight deadlines, dividing tasks, reviewing code through Git and presenting results to judges." },
    { period: "Rangsit University", title: "Projects and Team Workflow",
      place: "University projects",
      text: "Coordinated frontend and backend tasks in Agile-style teams, using Git branches, pull requests and code reviews." },
    { period: "Rangsit University", title: "Networking Lab Practitioner",
      place: "Networking labs",
      text: "Practised network troubleshooting with Wireshark, packet analysis and OSI-layer methodology." },
    { period: "2017 – 2020", title: "Mechanical Engineering",
      place: "Thanlyin Technological University, Myanmar", text: "" },
  ],

  // ---- EmailJS (PUBLIC values only) ----
  emailjs: {
    publicKey: "0SAZOX3iDMuwb1zUt",
    serviceId: "service_jo8tcou",
    templateId: "template_i5re5mj",
  },
};
