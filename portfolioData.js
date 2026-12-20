// =====================================================================
// ALL THE CONTENT OF THE WEBSITE LIVES IN THIS ONE FILE.
// To change text, skills, projects etc. just edit the values below.
// You do NOT need to touch the components.
// =====================================================================

// ---------- Personal details (CHANGE THESE TO YOUR OWN) ----------
export const profile = {
  name: "KODURI BHAVANI",
  role: "Web Developer",
  // Words that are typed automatically in the hero section
  typedRoles: ["Web Developer", "Python", "Java", "Problem Solver"],
  intro:
    "I'm a passionate developer who loves building clean, responsive and user friendly websites using HTML, CSS, JavaScript and React JS.",
  aboutTitle: "Modern Web Designer",
  aboutText:
    "I enjoy turning ideas into real working websites. I have worked on college projects, mini projects and team projects where I handled the front-end design, component structure and responsive layouts. I am always learning new technologies and improving my skills.",
  email: "bhavanikoduri18@gmail.com",
  phone: "+91 9848342964",
  location: "Hyderabad, India",
  birthday: "24 dec 2005",
  degree: "B.Tech",
  socials: [
    { label: "GitHub", url: "https://share.google/bqV0aR6HU6rfS2qWk" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/bhavani-koduri-b4583541a" },
    { label: "Instagram", url: "https://www.instagram.com/ms_.heartless_?gwpx=MWNnYzJ6bHBlMGRr" },
  ],
};

// ---------- Navigation links (id must match the section id) ----------
export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Service" },
  { id: "portfolio", label: "Portfolio" },
  { id: "resume", label: "Resume" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
];

// ---------- Numbers shown in the About section ----------
export const stats = [
  { value: "5+", label: "Projects Done" },
  { value: "3+", label: "Technologies" },
  { value: "2+", label: "Years Learning" },
];

// ---------- Services ----------
export const services = [
  {
    icon: "💻",
    title: "Java",
    text: "Ecommerce Application",
  },
  {
    icon: "💻",
    title: "Web Application",
    text: "CyberRakshaofTrust",
  },
  
];

// ---------- Portfolio projects ----------
// category must be one of: "Web", "Design", "App"
export const projects = [
  {
    id: 1,
    title: "Online Shopping Website",
    category: "Web",
    tech: "React, CSS",
    color: "linear-gradient(135deg, #ff5a5f, #ff9a8b)",
    description: "E-commerce front-end with product list, cart and checkout page.",
  },
  {
    id: 2,
    title: "Weather App",
    category: "App",
    tech: "React, API",
    color: "linear-gradient(135deg, #4facfe, #00f2fe)",
    description: "Shows live weather of any city using a public weather API.",
  },
  {
    id: 3,
    title: "Brand Logo Pack",
    category: "Design",
    tech: "Photoshop",
    color: "linear-gradient(135deg, #a18cd1, #fbc2eb)",
    description: "Set of logo concepts and colour palettes for a small business.",
  },
  {
    id: 4,
    title: "Student Management",
    category: "Web",
    tech: "HTML, CSS, JS",
    color: "linear-gradient(135deg, #43e97b, #38f9d7)",
    description: "Add, edit and delete student records with search option.",
  },
  {
    id: 5,
    title: "To-Do List App",
    category: "App",
    tech: "React, localStorage",
    color: "linear-gradient(135deg, #f6d365, #fda085)",
    description: "Task manager that saves your tasks in the browser.",
  },
  {
    id: 6,
    title: "Event Poster Design",
    category: "Design",
    tech: "Canva, Figma",
    color: "linear-gradient(135deg, #1b1f2a, #485563)",
    description: "Creative posters designed for college fests and events.",
  },
];

// Buttons shown above the project grid
export const projectFilters = ["All", "Web", "App", "Design"];

// ---------- Resume ----------
export const education = [
  {
    year: "2025 - 2029",
    title: "Bachelor's Degree",
    place: "Malla Reddy Vishwavidhyapeeth",
    text: "Studying core computer subjects, web technologies and software development.",
  },
  {
    year: "2023 - 2025",
    title: "Intermediate",
    place: "Gauthami Junior College",
    text: "Completed with good marks and started learning programming.",
  },
];

export const experience = [
  {
    year: "2025",
    title: "Web Development Intern",
    place: "Fresher",
    text: "Worked on front-end pages using React JS and fixed UI bugs.",
  },
  
];

// percent = how full the skill bar is
export const skills = [
  { name: "HTML", percent: 90 },
  { name: "CSS", percent: 85 },
  { name: "JavaScript", percent: 75 },
  { name: "React JS", percent: 70 },
  { name: "Git & GitHub", percent: 65 },
  { name: "Figma / Photoshop", percent: 60 },
];

// ---------- Certificates ----------
// link = URL of the certificate (Google Drive / Coursera etc.).
// Leave link as "" if you do not have one - the button will be hidden.
export const certificates = [
  {
    id: 1,
    icon: "🏅",
    title: "CODEC TECHNOLOGIES",
    issuer: "Udemy",
    date: "Oct 2026",
    link: "https://ap.wps.com/cms/docs/d/cbCaehdswq8puVA6?lg=en-US&sa=601.1074&ps=0&refer=whatsapp",
  },
 
  {
    id: 2,
    icon: "📜",
    title: "iCAT",
    issuer: "Coursera",
    date: "Jun 2026",
    link: "https://ap.wps.com/cms/docs/d/cbCaehPsK9kJ8xTL?lg=en-US&sa=601.1074&ps=0&refer=whatsapp"
,
  },
  {
    id: 3,
    icon: "🏆",
    title: "AWS",
    issuer: "College Tech Fest",
    date: "Mar 2026",
    link: "https://ap.wps.com/cms/docs/d/cbCaeg7um6ByCa1G?lg=en-US&sa=601.1074&ps=0&refer=whatsapp"
,
  },
 
  
];
