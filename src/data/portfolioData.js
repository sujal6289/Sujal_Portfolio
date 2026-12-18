export const personalInfo = {
  name: "Sujal Anant Supekar",
  role: "Electronics & Computer Technology Undergrad",
  headline: "Engineering Ideas Into Software.",
  bio: "Electronics and Computer Technology undergraduate at PICT Pune, interested in software development, backend engineering, problem-solving, and building practical applications.",
  location: "Pune, Maharashtra, India",
  email: "sujalsupekar6289@gmail.com",
  phone: "8766457435",
  formattedPhone: "+91 87664 57435",
  college: "Pune Institute of Computer Technology (PICT), Pune",
  degree: "B.E. in Electronics and Computer Technology",
  gradYear: "2024–2028",
  cgpa: "8.83/10",
  resumePath: "/Sujal-Supekar-Resume.pdf",
  // To change your photo: replace public/sujal-photo.jpg with the new image
  // (square, ~800px), or point this at a new file in /public.
  photo: "/sujal-photo.jpg",
  shortName: "Sujal Supekar",
  title: "Backend Engineer & Competitive Programmer",
  tagline: "I build reliable backend systems and solve hard algorithmic problems. Student at PICT Pune.",
  availability: "Open to engineering roles & internships",
  about: [
    "I'm an Electronics & Computer Technology undergrad at PICT Pune who enjoys the part of software most people never see: APIs, data models, and the logic that keeps systems correct under real-world use.",
    "Lately I've been building products for real people: with my team I'm working on Shet Samruddhi, a farming app for Maharashtra with AI leaf-disease checks, satellite field maps and full Marathi support, where I built the My Farm crop planner and profit tracking.",
    "Most of my practice comes from competitive programming — 1000+ problems across LeetCode, CodeChef and Codeforces — which shapes how I write code: think about edge cases first, measure complexity, keep it simple. Off the keyboard I lead UHV initiatives in the ECE department and play volleyball and basketball for PICT.",
  ],
  socials: {
    github: "https://github.com/sujal6289",
    linkedin: "https://www.linkedin.com/in/sujal-supekar-121981339/",
    leetcode: "https://leetcode.com/u/sujalsupekar/",
    codechef: "https://www.codechef.com/users/sujal6289",
    codeforces: "https://codeforces.com/profile/sujal_supekar",
  }
};

export const stats = [
  { label: "Current CGPA", value: "8.83", sub: "PICT Pune" },
  { label: "Problems Solved", value: "1000+", sub: "LeetCode", link: "https://leetcode.com/u/sujalsupekar/" },
  { label: "CodeChef", value: "3★", sub: "View profile", link: "https://www.codechef.com/users/sujal6289" },
  { label: "Codeforces", value: "Pupil", sub: "View profile", link: "https://codeforces.com/profile/sujal_supekar" },
];

export const nowData = [
  { label: "Building", text: "Shet Samruddhi, an agri-tech app for Maharashtra's farmers" },
  { label: "Studying", text: "B.E. Electronics & Computer Technology at PICT (2024–2028)" },
  { label: "Practising", text: "Rated contests on CodeChef and Codeforces" },
  { label: "Leading", text: "Universal Human Values initiatives, ECE Department" },
];

export const educationData = [
  {
    institution: "Pune Institute of Computer Technology (PICT), Pune",
    degree: "B.E. in Electronics and Computer Technology",
    period: "2024 – 2028",
    score: "CGPA: 8.83 / 10",
    badge: "Undergraduate",
    details: "Focusing on core computer science foundations, backend systems, data structures, algorithms, and hardware-software integration.",
    current: true,
  },
  {
    institution: "Yashwantrao Mohite College, Pune",
    degree: "Higher Secondary Certificate (HSC / Class XII)",
    period: "2022 – 2024",
    score: "87.33%",
    badge: "HSC Board",
    details: "Strong academic foundation in Mathematics, Physics, and Computer Science.",
    current: false,
  },
  {
    institution: "New English Medium School",
    degree: "Secondary School Certificate (SSC / Class X)",
    period: "2021 – 2022",
    score: "90.80%",
    badge: "SSC Board",
    details: "Distinction in academics and early leadership in extracurricular school activities.",
    current: false,
  },
];

export const skillCategories = [
  {
    category: "Programming Languages",
    iconName: "Code2",
    description: "Core languages for systems, algorithms, and backend services",
    skills: ["C++", "Java", "Python", "SQL"],
  },
  {
    category: "Backend Technologies",
    iconName: "Server",
    description: "Robust service engineering, API design, and security",
    skills: ["Node.js", "Express.js", "REST APIs", "JWT Authentication"],
  },
  {
    category: "Frontend & Frameworks",
    iconName: "Layout",
    description: "Product UIs for the apps I build",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "FastAPI"],
  },
  {
    category: "Databases & Libraries",
    iconName: "Database",
    description: "Relational data modeling, querying, and ORM/drivers",
    skills: ["PostgreSQL", "MySQL", "pg"],
  },
  {
    category: "Cloud Computing",
    iconName: "Cloud",
    description: "Cloud fundamentals and scalable infrastructure",
    skills: ["AWS", "Cloud Computing Fundamentals"],
  },
  {
    category: "Cybersecurity",
    iconName: "ShieldCheck",
    description: "Secure data transit, cryptosystems, and protocol integrity",
    skills: ["Network Security", "Cryptography", "TLS/SSL", "Encryption", "Digital Signatures"],
  },
  {
    category: "Core Computer Science",
    iconName: "Cpu",
    description: "Theoretical bedrock and high-performance computing principles",
    skills: ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks"],
  },
];

// cover.type: "image" (uses cover.src) | "attendance" | "audio" — the last two are drawn in code.
export const projectsData = [
  {
    id: "shet-samruddhi",
    title: "Shet Samruddhi",
    subtitle: "A farming companion for smallholder farmers in Maharashtra",
    category: "Agri-Tech · Team project",
    role: "Full-stack developer · team of 3",
    description:
      "A mobile-first app that helps farmers plan crops, check leaf disease from a photo, compare mandi prices and find government schemes, in English and Marathi. It connects four roles: farmer, Gaon Mandi Mitra, buyer and admin.",
    highlights: [
      { value: "38", label: "disease classes" },
      { value: "14", label: "crops the AI checks" },
      { value: "4", label: "user roles" },
      { value: "2", label: "languages" },
    ],
    contributions: [
      "Built My Farm: a Crop Library for 8 Maharashtra crops, crop lifecycle with stages and harvest window, daily tasks and an activity log.",
      "Added cost estimates, an expense tracker, and sales & profit tracking for each crop.",
      "Extended Mandi Mitra with crop grades, a Mitra quality check, today's rates and a best-market pick.",
      "Made read-aloud speak natural Marathi, converting numbers, units and dates into Marathi words.",
    ],
    features: [
      "AI Crop Check: an ONNX MobileNetV2 model on FastAPI diagnoses leaf disease from one photo, and says so honestly when unsure.",
      "Satellite field health map from Sentinel-2 imagery via Google Earth Engine; farmers draw their field on a Leaflet map.",
      "Mandi Mitra ranks nearby markets by what the farmer actually keeps after transport and market charges.",
    ],
    techStack: ["Next.js 15", "TypeScript", "React 19", "Tailwind CSS", "FastAPI", "ONNX", "Google Earth Engine", "Leaflet"],
    workflow: [
      { step: "01", title: "Plan & record", desc: "Add a crop, follow daily tasks, log costs and activity" },
      { step: "02", title: "Check crop health", desc: "Leaf photo → AI diagnosis; field → satellite health map" },
      { step: "03", title: "Sell better", desc: "Compare mandis, pool through a Mitra, accept buyer offers" },
    ],
    github: "https://github.com/neels634/Data_sci_proj",
    cover: { type: "image", src: "/projects/shet-samruddhi.jpg", alt: "Rows of tomato and onion crops on a Maharashtra farm at sunset" },
    featured: true,
  },
  {
    id: "bunk-buddy",
    title: "Bunk Buddy",
    subtitle: "Smart attendance planner & optimizer",
    category: "Full-stack · Solo project",
    role: "Solo developer",
    description:
      "Tells students exactly how many classes they can safely skip, and which days are best to skip, while staying above each course's attendance target.",
    highlights: [
      { value: "0–100", label: "bunk safety score" },
      { value: "4", label: "attendance states" },
      { value: "7-day", label: "timetable builder" },
    ],
    features: [
      "Exact bunk-quota maths: how many classes you can skip, or how many you must attend to recover.",
      "What-if simulator with per-course sliders that shows projected attendance and risk in real time.",
      "Smart Bunk Advisor ranks days by timetable load, labs and Monday/Friday adjacency.",
      "REST API on Node.js & Express with PostgreSQL (pg pooling), JWT auth and bcrypt password hashing.",
    ],
    techStack: ["Next.js 14", "React", "Node.js", "Express.js", "PostgreSQL", "JWT", "Tailwind CSS"],
    workflow: [
      { step: "01", title: "Set up", desc: "Courses, targets (75%, 80%…) and weekly timetable" },
      { step: "02", title: "Log daily", desc: "One tap: present, bunked, duty leave or cancelled" },
      { step: "03", title: "Plan", desc: "Safe-skip quota, what-if simulation and ranked bunk days" },
    ],
    github: "https://github.com/sujal6289/Bunkbuddy",
    cover: { type: "attendance" },
    featured: true,
  },
  {
    id: "ai-classroom-assistant",
    title: "AI Classroom Assistant",
    subtitle: "Turns missed lectures into study notes",
    category: "AI / ML · Academic project",
    role: "Developer",
    description: "A Whisper-based pipeline that converts recorded lectures into transcripts, summaries, notes and flashcards, so students can catch up on classes they missed.",
    features: [
      "Audio preprocessing and chunking to handle long classroom recordings reliably.",
      "Whisper speech-to-text for accurate lecture transcripts.",
      "NLP step that produces concise summaries, revision notes and flashcards.",
    ],
    techStack: ["Python", "Whisper", "NLP", "Speech Recognition"],
    workflow: [
      { step: "01", title: "Preprocess", desc: "Normalize and chunk the recording" },
      { step: "02", title: "Transcribe", desc: "Whisper turns speech into text" },
      { step: "03", title: "Study kit", desc: "Summaries, notes and flashcards" },
    ],
    github: "https://github.com/sujal6289/AI-Assitant-For-Classroom",
    cover: { type: "audio" },
    featured: false,
  },
];

export const experienceData = [
  {
    role: "Universal Human Values (UHV) Head",
    organization: "ECE Department, PICT",
    period: "PICT Pune",
    type: "Departmental Leadership",
    description: "Coordinated student engagement activities and departmental initiatives promoting Universal Human Values, fostering community leadership and ethics among peers.",
    highlights: [
      "Coordinated student engagement initiatives and workshops across the department.",
      "Facilitated ethical leadership and peer collaboration forums."
    ]
  },
  {
    role: "Class Representative",
    organization: "PICT",
    period: "PICT Pune",
    type: "Student Governance",
    description: "Acted as a communication link between classmates and faculty, helping coordinate class activities, lab schedules, and academic announcements.",
    highlights: [
      "Bridge between faculty members and 70+ engineering classmates.",
      "Coordinated daily schedules, academic updates, and departmental announcements."
    ]
  },
  {
    role: "Management Team Member",
    organization: "INC, PICT",
    period: "PICT Pune",
    type: "Institutional Event Management",
    description: "Supported team coordination and the planning and execution of organizational activities for PICT's flagship initiatives.",
    highlights: [
      "Supported logistics, inter-team scheduling, and operational execution.",
      "Contributed to large-scale campus events and student participation."
    ]
  }
];

export const achievementsData = [
  {
    title: "3-Star Rated on CodeChef",
    category: "Competitive Programming",
    description: "Demonstrated consistent algorithm design, speed, and mathematical problem-solving in rated division contests.",
    link: "https://www.codechef.com/users/sujal6289",
    badge: "CodeChef",
    highlight: "Rating: 3-Star"
  },
  {
    title: "Pupil Rank on Codeforces",
    category: "Competitive Programming",
    description: "Competed in high-stakes worldwide rated rounds, solving complex combinatorics and data structure challenges.",
    link: "https://codeforces.com/profile/sujal_supekar",
    badge: "Codeforces",
    highlight: "Rank: Pupil"
  },
  {
    title: "1000+ Algorithmic Problems Solved",
    category: "Data Structures & Algorithms",
    description: "Extensive problem-solving across LeetCode, CodeChef, and Codeforces spanning graphs, dynamic programming, trees, and system logic.",
    link: "https://leetcode.com/u/sujalsupekar/",
    badge: "LeetCode & Beyond",
    highlight: "1000+ Solved"
  },
  {
    title: "1st Prize at Avishkar AlgoBid",
    category: "Algorithmic Contest",
    description: "Secured first place in algorithmic problem-solving competition testing optimal time complexity and strategic problem selection.",
    badge: "1st Prize Winner",
    highlight: "Champion"
  },
  {
    title: "Top 5 Finalist — HACK-O-BIT",
    category: "National Hackathon",
    description: "Ranked among the Top 5 Teams at HACK-O-BIT, a national-level hackathon supported by the Google Developer Community.",
    badge: "National Finalist",
    highlight: "Top 5 Nationwide"
  },
  {
    title: "Inter-College Sports Representation",
    category: "Athletics & Team Sports",
    description: "Represented PICT in competitive inter-college volleyball and basketball tournaments, cultivating resilience and team synergy.",
    badge: "PICT Sports",
    highlight: "Volleyball & Basketball"
  }
];

// Reusable certifications section ready for future additions.
// Kept empty according to resume truth; when items are added, the component automatically renders them.
export const certificationsData = [];
