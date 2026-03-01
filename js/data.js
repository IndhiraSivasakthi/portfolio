/**
 * ==========================================
 *  PORTFOLIO DATA — data.js
 *  Edit this file to update portfolio content
 * ==========================================
 */


// ── Typewriter Phrases ──────────────────────
const typewriterPhrases = [
  "Java Spring Boot APIs", 
  "React & Angular UIs",
  "RESTful Backend Systems",
  "AI/ML Solutions",
  "Full-Stack Web Apps",
];


// ── Skills Data ─────────────────────────────
const skillsData = {
  frontend: [
    { name: "HTML5", icon: "bxl-html5", color: "#e34f26", level: "Advanced" },
    { name: "CSS3", icon: "bxl-css3", color: "#1572b6", level: "Advanced" },
    { name: "JavaScript", icon: "bxl-javascript", color: "#f7df1e", level: "Advanced" },
    { name: "React", icon: "bxl-react", color: "#61dafb", level: "Intermediate" },
    { name: "Angular", icon: "bxl-angular", color: "#dd0031", level: "Beginner" },
    { name: "Node.js", icon: "bxl-nodejs", color: "#339933", level: "Intermediate" },
    { name: "Bootstrap", icon: "bxl-bootstrap", color: "#7952b3", level: "Intermediate" },
    { name: "Python", icon: "bxl-python", color: "#3776ab", level: "Beginner" },
  ],
  backend: [
    { name: "Java", icon: "bxl-java", color: "#f89820", level: "Advanced" },
    { name: "Spring Boot", icon: "bx-leaf", color: "#6db33f", level: "Intermediate" },
    { name: "Hibernate", icon: "bx-data", color: "#bcae79", level: "Intermediate" },
    { name: "JPA", icon: "bx-code-curly", color: "#6db33f", level: "Intermediate" },
    { name: "MySQL", icon: "bx-server", color: "#4479a1", level: "Advanced" },
    { name: "MongoDB", icon: "bxl-reddit", color: "#47b5ff", level: "Intermediate" },
    { name: "REST APIs", icon: "bx-transfer", color: "#8b5cf6", level: "Advanced" },
    { name: "Spring MVC", icon: "bx-code-curly", color: "#6db33f", level: "Intermediate" },
    { name: "Node.js", icon: "bxl-nodejs", color: "#339933", level: "Beginner" },
    { name: "MySQL", icon: "bx-server", color: "#4479a1", level: "Advanced" },
    { name: "JDBC", icon: "bx-link", color: "#6366f1", level: "Intermediate" },
    { name: "Flask", icon: "bx-flask-alt", color: "#f10b0b", level: "Intermediate" },

  ],
  tools: [
    { name: "Git", icon: "bxl-git", color: "#f05032", level: "Advanced" },
    { name: "GitHub", icon: "bxl-github", color: "#6e5494", level: "Advanced" },
    { name: "VS Code", icon: "bx-code-alt", color: "#007acc", level: "Expert" },
    { name: "Postman", icon: "bx-send", color: "#ff6c37", level: "Advanced" },
    { name: "Maven", icon: "bx-package", color: "#c71a36", level: "Intermediate" },
    { name: "Eclipse", icon: "bx-code-alt", color: "#2c2255", level: "Advanced" },  
    { name: "IntelliJ IDEA", icon: "bx-brain", color: "#fe315d", level: "Intermediate" },
    { name: "Google Colab", icon: "bx-brain", color: "#4285f4", level: "Advanced" }

  ],
};


// Skill level → bar width mapping
const levelWidths = {
  "Expert": "95%",
  "Advanced": "80%",
  "Intermediate": "65%",
  "Beginner": "40%",
};


// ── Projects Data ────────────────────────────
const projectsData = [
  {
    title: "Fake News Detection System",
    category: "AI/ML",
    desc: "Designed a hybrid transformer-based fake news detection system leveraging RoBERTa, Graph Neural Networks (GNN), and Hierarchical Attention Networks (HAN) for advanced contextual analysis. Implemented multilingual support, integrated BART-based text summarization, and performed sentiment analysis for enhanced content evaluation. Developed speech-to-text input functionality and integrated a Telegram bot using Flask REST APIs for real-time interaction. Achieved 99.77% accuracy on the ISOT dataset and 97.48% on the WeLFake dataset.",    image: "assets/projects/fake-news.png",
    tags: ["Python", "Flask", "RoBERTa", "GNN", "Telegram Bot", "BART"],
    liveUrl: "#",
    codeUrl: "https://github.com/IndhiraSivasakthi/FAKE-NEWS-DETECTION-USING-HYBRID-TRANSFORMER--BASED-MODEL",
  },
  {
    title: "Ride Sharing Application",
    category: "Fullstack",
    desc: "Developed a full-stack ride-sharing application with secure user authentication, ride booking, and payment modules. Built RESTful APIs using Spring Boot and implemented CRUD operations for users, drivers, rides, and bookings. Managed data persistence with Hibernate and MySQL to ensure secure and efficient database handling. Integrated fare calculation and feedback modules to enhance overall user experience and system reliability.",    image: "assets/projects/ride-sharing.png",
    tags: ["React", "Spring Boot", "Hibernate", "MySQL"],
    liveUrl: "#",
    codeUrl: "https://github.com/IndhiraSivasakthi/Ride-Sharing-Application-Using-React-and-Hibernate",
  },
  {
    title: " Brunt-Reversal-Just-In-Time-Glitch-Prophecy (Warehouse Management System)",
    category: "Fullstack",
    desc: "Developed a Warehouse Management System using Angular, Spring Boot and MySQL.Implemented role-based access control (Admin/ Staff) and QR code-based product tracking, reducing stock errors by 25%.Automated inventory and issue reporting workflows,improving efficiency by 30%",
    image: "assets/projects/warehouse.png",
    tags: ["Angular", "Spring Boot", "MySQL", "QR Code"],
    liveUrl: "#",
    codeUrl: "https://github.com/IndhiraSivasakthi/BRUNT-REVERSAL-JUST-IN-TIME-GLITCH-PROPHECY",
  },
  {
    title: "PPE Safety Detection (YOLOv5)",
    category: "AI/ML",
    desc: "Developed an AI-based PPE detection system using YOLOv5 to identify helmets, vests, and gloves in real-time. Enhanced safety compliance monitoring in industrial environments such as oil rigs and refineries through automated computer vision techniques. Achieved 20% higher detection accuracy compared to traditional manual monitoring methods.",    image: "assets/projects/ppe-detection.png",
    tags: ["Python", "YOLOv5", "Computer Vision"],
    liveUrl: "#",
    codeUrl: "https://github.com/IndhiraSivasakthi/-Safety-Equipment-Detection-Using-Yolov5-For-Industrial-Surveillance",
  },
  {
  title: "Heart Disease Prediction using Machine Learning",
  category: "AI/ML",
  desc: "Machine learning-based heart disease prediction system developed during National Instruments Innovation Center internship. Trained and evaluated models including Logistic Regression and Random Forest on patient health datasets to predict disease likelihood. Implemented a simple risk visualization interface for better interpretation of results.",
  image: "assets/projects/heart-disease-prediction.png",
  tags: ["Python", "Scikit-learn", "Machine Learning", "Data Analysis"],
  liveUrl: "#",
  codeUrl: "https://github.com/IndhiraSivasakthi/Heart-Disease-Prediction-using-Machine-Learning",
},
];


// ── Experience Data ──────────────────────────
const experienceData = [
  {
    role: "Full Stack Developer Intern",
    company: "VCodez",
    location: "Remote (Chennai)",
    duration: "May 2025 – July 2025",
    desc: "Developed Warehouse Management System using Angular, Spring Boot & MySQL. Implemented role-based access control (Admin/Staff) and QR code-based product tracking, reducing stock errors by 25%. Automated inventory and issue reporting workflows, improving efficiency by 30%.",
    certificateUrl: "assets/certificates/VCodez_Internship.pdf",
  },
  {
    role: "AIML Intern",
    company: "Oil and Natural Gas Corporation (ONGC)",
    location: "Hybrid (Karaikal)",
    duration: "May 2023 – June 2023",
    desc: "Developed AI-based PPE detection system using YOLOv5 for helmets, vests, and gloves. Enhanced safety compliance monitoring in industrial environments such as oil rigs and refineries. Achieved 20% higher detection accuracy compared to manual monitoring.",
    certificateUrl: "assets/certificates/ONGC_Internship.pdf",
  },
  {
  role: "Machine Learning Intern",
  company: "National Instruments Innovation Center",
  location: "Remote",
  duration: "May 2024 – June 2024",
  desc: "Built a machine learning model to predict the likelihood of heart disease using patient health data. Experimented with multiple algorithms including Logistic Regression and Random Forest to improve prediction performance. Developed a simple visualization tool to display and interpret patient risk assessments.",
  certificateUrl: "assets/certificates/NIIC_Internship.pdf",
},
];


// ── Contact Data ─────────────────────────────
const contactData = {
  email: "sivasakthiindhira@gmail.com",
  phone: "+91 9514491856",
  location: "Puducherry, India",
  socials: {
    github: "https://github.com/IndhiraSivasakthi/",
    linkedin: "https://www.linkedin.com/in/j-indhira-sivasakthi-b50209334/",
  },
};
