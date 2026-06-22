// Single source of truth for all portfolio content.
// Edit this file to update the site — no need to touch components.

export const profile = {
  name: "Vishal Kumar",
  role: "B.Tech CSE Student",
  tagline: "Full-stack engineer & deep learning builder",
  location: "Kolkata, West Bengal",
  phone: "+91-9341480104",
  email: "vishalchoubey321@gmail.com",
  github: "https://github.com/Vishal45kumar",
  linkedin: "https://www.linkedin.com/in/vishal-kumar-3329062b7/",
  summary:
    "Innovative B.Tech CSE student with strong knowledge of DSA in C++, MERN stack web development, and deep learning concepts like ANN and CNN. Solid grounding in core CS — DBMS, Operating Systems, and OOP. I build full-stack products and image-based disease detection systems, drawn to problems where code meets the real world.",
};

export const education = [
  {
    institution: "Heritage Institute of Technology",
    location: "Kolkata, West Bengal, India",
    degree: "B.Tech in Computer Science and Engineering",
    detail: "CGPA: 9.54",
    period: "2023 – 2027",
  },
  {
    institution: "Sardar Patel Public School",
    location: "Bokaro, Jharkhand, India",
    degree: "Higher Secondary Education (CBSE)",
    detail: "Percentage: 94.2%",
    period: "2022 – 2023",
  },
  {
    institution: "Sardar Patel Public School",
    location: "Bokaro, Jharkhand, India",
    degree: "Secondary Education (CBSE)",
    detail: "Percentage: 94.8%",
    period: "2020 – 2021",
  },
];

export const projects = [
  {
    id: "hms",
    name: "Hospital Management System",
    tagline: "Role-based care coordination platform",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "Clerk", "Stripe"],
    points: [
      "Built a full-stack application with role-based access for Patients, Doctors, and Admin.",
      "Implemented Clerk authentication and Stripe payments.",
      "Enabled appointment booking, tracking, and history.",
      "Designed an admin dashboard with analytics and system overview.",
      "Deployed on Render with a responsive UI.",
    ],
    links: [
      {
        label: "Patient/Doctor",
        href: "https://medicare-frontend-csbm.onrender.com/",
      },
      { label: "Admin", href: "https://medicare-admin-lnot.onrender.com/" },
      {
        label: "GitHub",
        href: "https://github.com/Vishal45kumar/Hospital-Management",
      },
    ],
    metric: { value: "3", label: "user roles" },
  },
  {
    id: "ava",
    name: "AI-Powered Virtual Assistant",
    tagline: "Voice-driven assistant on the Gemini API",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "Gemini API"],
    points: [
      "Developed an AI assistant handling voice commands using the Gemini API.",
      "Performs tasks like answering queries and opening websites.",
      "Built a real-time, responsive UI with a smooth interaction experience.",
    ],
    links: [
      {
        label: "Live Demo",
        href: "https://ai-assistant-frontend-cic5.onrender.com/signup",
      },
      {
        label: "GitHub",
        href: "https://github.com/Vishal45kumar/AI-Assistant",
      },
    ],
    metric: { value: "Voice", label: "command input" },
  },
  {
    id: "pdd",
    name: "Plant Disease Detection",
    tagline: "CNN-based crop diagnosis from leaf images",
    stack: ["Python", "TensorFlow", "Keras", "NumPy", "Streamlit", "CNN"],
    points: [
      "Developed an AI-powered web app to detect plant diseases using a CNN trained on 87K images across 38 classes.",
      "Achieved 94% classification accuracy by tuning hyperparameters and optimizing model architecture.",
      "Implemented real-time image upload with prediction and confidence score via a Streamlit interface.",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Vishal45kumar/Plant-Disease-Detection",
      },
    ],
    metric: { value: "94%", label: "accuracy · 87K images" },
  },
];

export const skills = {
  Languages: ["C", "C++", "Python", "JavaScript", "HTML", "CSS"],
  "Full Stack Development": [
    "MongoDB",
    "Express.js",
    "React.js",
    "Node.js",
    "Tailwind CSS",
    "REST API",
  ],
  "Core CS Subjects": ["DSA", "DBMS", "OOP", "Operating Systems"],
  "Machine Learning & Deep Learning": [
    "ANN",
    "CNN",
    "TensorFlow",
    "Scikit-learn",
    "NumPy",
    "Pandas",
  ],
  Tools: ["Git", "GitHub", "VS Code", "Linux"],
};

export const achievements = [
  { year: "2023", title: "Reliance Foundation Undergraduate Scholar" },
  { year: "2024", title: "Runner-Up, Hult Prize Competition" },
  { year: "2025", title: "Finalist, Smart Bengal Hackathon" },
  { year: "2026", title: "Finalist, Aignite OnCampus Hackathon" },
];

export const certifications = [
  { title: "Full Stack Web Development", issuer: "Hitesh Choudhary (Udemy)" },
  { title: "Full Python Course", issuer: "Infosys Springboard Program" },
];

export const extracurricular = [
  {
    org: "GDG-HITK (Google Developer Club)",
    role: "Member",
    detail:
      "Participated and volunteered in various tech events and conferences.",
  },
  {
    org: "NSS-HITK",
    role: "Member",
    detail:
      "Volunteered in community service initiatives and student engagement activities.",
  },
];
