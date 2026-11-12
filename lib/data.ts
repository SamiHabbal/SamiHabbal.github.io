// All site content lives here — edit this file to update the website.

export const profile = {
  name: "Sami Habbal",
  firstName: "Sami",
  role: "Computer Engineering Student",
  school: "University of Guelph",
  location: "Mississauga, ON",
  tagline:
    "I build software that touches the real world; Mars rover arms, phishing detectors, voice-controlled assistants, and test automation that keeps production honest.",
  email: "Shemhabbal@gmail.com",
  linkedin: "https://www.linkedin.com/in/sami-habbal-aaa2072a8",
  github: "https://github.com/SamiHabbal",
  resume: "/Sami_Habbal_Resume.pdf",
  // Square photo in public/images/ — set to null to show the "SH" initials instead
  photo: "/images/Portfolio_photo.png" as string | null,
  openTo: "Open to co-op & internship opportunities",
};

export const about = [
  "I love meeting new people and building lasting connections. I always try to leave a positive impression; a laugh, a good conversation, or a small gift to make someone's day better.",
  "Part of being a positive force is having a strong technical background. I'm a Computer Engineering (Co-op) student at the University of Guelph, and I've spent my time across machine learning, robotics, systems programming, and QA automation.",
  "Outside of code, reading and writing fiction and nonfiction is a big hobby of mine. It's given me a creative mind that shows up in my design work and the ideas I bring to a team.",
];

export const stats = [
  { value: "98%", label: "Accuracy on a fine-tuned LLM phishing/spam detector" },
  { value: "2", label: "Software internships completed" },
  { value: "12+", label: "Critical defects caught in production apps" },
  { value: "3 yrs", label: "Building Mars rover software" },
];

export type Job = {
  title: string;
  company: string;
  location: string;
  dates: string;
  points: string[];
  tags: string[];
};

export const experience: Job[] = [
  {
    title: "QA Intern — Automation & Test Engineering",
    company: "First National Financial LP",
    location: "Toronto, ON",
    dates: "Jan 2026 – Aug 2026",
    points: [
      "Automated end-to-end regression test suites for internal core applications using C# and Selenium, expanding automated test coverage.",
      "Identified and documented 12+ critical application defects in Azure DevOps, working directly with developers to speed up bug resolution.",
      "Used Azure DevOps and GitHub for version control and task management within an Agile team.",
    ],
    tags: ["C#", "Selenium", "Azure DevOps", "Agile"],
  },
  {
    title: "Software Engineering Intern",
    company: "AthenaGuard",
    location: "Guelph, ON",
    dates: "Aug 2024 – Dec 2024",
    points: [
      "Engineered threat detection systems analyzing emails and links to protect users from phishing and malware.",
      "Developed, trained, quantized, and fine-tuned a Random Forest phishing-link classifier with Scikit-Learn, reaching 87% detection accuracy.",
      "Fine-tuned a Large Language Model for SMS spam and phishing detection, reaching 98% accuracy on evaluation sets.",
    ],
    tags: ["Python", "Scikit-Learn", "LLMs", "Security"],
  },
];

export const leadership = [
  {
    title: "Co-President",
    org: "Guelph AI Club",
    dates: "Jan 2024 – Jul 2026",
    detail:
      "Ran workshops on Pandas, NumPy, Scikit-Learn, and TensorFlow, and led discussions on real-world AI applications and industry news.",
  },
  {
    title: "Member",
    org: "Guelph Cyber Security Club",
    dates: "Jan 2024 – Jul 2026",
    detail:
      "Built the Jarvis AI project with the club and competed at the Toronto Tech Expo 2024.",
  },
  {
    title: "Software Member",
    org: "Guelph Robotics Team",
    dates: "Sep 2023 – Jul 2026",
    detail:
      "Developed software for the club's Mars Rover, and programmed a C++ Sumobot that reacts dynamically to its surroundings.",
  },
];

export type Project = {
  name: string;
  blurb: string;
  points: string[];
  tags: string[];
  dates: string;
  link?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: "Mars Rover Software",
    blurb:
      "Software for the Guelph Robotics Club rover competing at the Canadian International Rover Challenge (CIRC).",
    points: [
      "Designed and tested autonomous control algorithms for the rover's robotic arm.",
      "Integrated ROS2 services with camera systems for real-time image acquisition and telemetry simulation.",
    ],
    tags: ["Python", "ROS2", "Robotics"],
    dates: "Sep 2023 – Present",
    featured: true,
  },
  {
    name: "Jarvis AI",
    blurb:
      "An interactive assistant controlled by hand gestures and voice, built with the Cyber Security Club.",
    points: [
      "Computer-vision hand tracking for application control.",
      "Selenium web-scraping pipelines fetch requested media from voice and text commands.",
      "Presented to an industry judging panel and recognized for its CV integration and UI.",
    ],
    tags: ["Python", "OpenCV", "Selenium", "Speech"],
    dates: "Jan – Mar 2024",
    featured: true,
  },
  {
    name: "Task Scheduler",
    blurb:
      "A low-latency task manager with a C backend and a PyQt6 desktop interface.",
    points: [
      "Linked-list task engine in C, exposed to Python through C/Cython bridges.",
      "Interactive PyQt6 GUI plus Linux terminal support.",
    ],
    tags: ["C", "Python", "PyQt6", "Cython", "Linux"],
    dates: "Mar – Apr 2025",
    link: "https://github.com/SamiHabbal/Task_Scheduler_Project",
    featured: true,
  },
  {
    name: "Autonomous Robot",
    blurb:
      "Arduino-based robot with modular motor, navigation, sensor, and colour-reading code.",
    points: [],
    tags: ["C++", "Arduino", "Embedded"],
    dates: "Course final project",
    link: "https://github.com/SamiHabbal/Robotics-6090_final_project",
  },
  {
    name: "Rogue Dungeon Game",
    blurb:
      "A dungeon-crawler game in Python with an MVC architecture, language bindings, and tests.",
    points: [],
    tags: ["Python", "MVC", "Testing"],
    dates: "CIS 2750",
    link: "https://github.com/SamiHabbal/CIS-2750-project",
  },
  {
    name: "Dockerized Zed Editor",
    blurb: "A Docker / Compose setup for running the Zed editor in a container.",
    points: [],
    tags: ["Docker", "DevOps"],
    dates: "2025",
    link: "https://github.com/SamiHabbal/Docker_Zed",
  },
];

export const skills = [
  {
    group: "Languages",
    items: ["Python", "C / C++", "C#", "Java", "SQL", "JavaScript", "HTML / CSS", "VHDL", "MATLAB"],
  },
  {
    group: "Libraries & Frameworks",
    items: ["PyTorch", "TensorFlow", "Scikit-Learn", "OpenCV", "Pandas", "NumPy", "ROS2", "PyQt6", "Selenium"],
  },
  {
    group: "Tools",
    items: ["Git / GitHub", "Docker", "Azure DevOps", "VS Code", "Visual Studio", "PyCharm", "IntelliJ", "Vivado", "Colab"],
  },
  {
    group: "CAD & Design",
    items: ["AutoCAD", "SolidWorks", "Photoshop", "GIMP"],
  },
];

export const education = {
  school: "University of Guelph",
  degree: "Bachelor of Engineering — Computer Engineering (Co-op)",
  dates: "Sep 2023 – May 2028",
  location: "Guelph, ON",
  coursework: ["Software Development & Integration", "Data Structures", "Microcomputer Interfacing"],
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];
