// Single source of truth for all portfolio content.
// Edit this file to update the site — components read from here only.

export const profile = {
  name: "Vicky Kumar",
  initials: "VK",
  role: "AI & ML Enthusiast | Full Stack Developer",
  roles: [
    "AI & ML Enthusiast",
    "Full Stack Developer",
    "Software Engineer in the making",
  ],
  goal: "Software Engineer + AI/ML Engineer",
  location: "Patna, Bihar (Permanent)",
  currentLocation: "Dehradun, Uttarakhand",
  email: "vickykumar23499@gmail.com",
  phone: "+91 9110958980",
  links: {
    linkedin: "https://www.linkedin.com/in/vickykumar001/",
    github: "https://github.com/vicky91-01",
    leetcode: "https://leetcode.com/u/Vicky9110/",
    gfg: "https://www.geeksforgeeks.org/profile/vickybazdeu",
    codechef: "https://www.codechef.com/users/vicky9110",
    resume: "https://drive.google.com/file/d/10olfBiFxS-pFG31EAgZ5Xzf1RD_6QqYE/view",
  },
  about: [
    "I'm a Computer Science undergraduate specializing in AI & Machine Learning, working toward becoming a Software Engineer who builds intelligent, production-grade systems — not just models that work in a notebook.",
    "My foundation is backend and full-stack engineering: designing clean APIs, structuring databases, and writing code that stays maintainable as it grows. I care about architecture as much as I care about output — a system should be easy to reason about a year from now, not just today.",
    "Data structures and problem solving are where I sharpen that thinking. I've worked through 450+ problems across platforms, not to collect a number, but because it's the fastest way to internalize how to break a hard problem into something solvable.",
    "I'm currently deepening my AI/ML skill set to sit alongside my backend experience, with the goal of building scalable systems where thoughtful software engineering and applied machine learning meet. I learn in public, ship what I build, and treat every project as a rehearsal for the next, harder one.",
  ],
  education: [
    {
      school: "Dev Bhoomi Uttarakhand University",
      degree: "Bachelor of Technology, Computer Science Engineering",
      specialization: "Artificial Intelligence & Machine Learning",
      period: "Expected Graduation 2027",
      metric: "CGPA 7.8",
    },
    {
      school: "Senior Secondary (12th)",
      degree: "Higher Secondary Education",
      specialization: null,
      period: null,
      metric: "70.4%",
    },
    {
      school: "Secondary (10th)",
      degree: "Secondary Education",
      specialization: null,
      period: null,
      metric: "75%",
    },
  ],
  experience: [
    {
      company: "Eduveera",
      role: "Full Stack Developer Intern",
      duration: "6 Months",
      description:
        "Built and maintained backend services for an education consulting platform, working across the Django stack from data models to production-facing APIs.",
      highlights: [
        "Developed and optimized REST APIs with Django REST Framework, improving response reliability for student and consultant dashboards",
        "Integrated the Gmail API to automate consultant-student communication workflows, reducing manual follow-up effort",
        "Configured Jazzmin for a customized Django admin experience, speeding up internal content management",
        "Wrote SQL-backed data models and queries, contributing to backend performance tuning under real usage",
        "Collaborated in an Agile workflow with Git-based version control, code reviews, and iterative delivery",
        "Documented API endpoints and internal workflows to support onboarding and long-term maintainability",
      ],
      stack: ["Django", "Django REST Framework", "JavaScript", "Tailwind CSS", "Gmail API", "Jazzmin", "SQL", "Git"],
    },
  ],
  projects: [
    {
      slug: "datayatra",
      name: "DataYatra",
      tagline: "Interactive learning platform for SQL and Python",
      description:
        "A hands-on learning platform where users write and execute real SQL and Python code in the browser, track progress against structured modules, and compete on leaderboards. Built to make practicing query-writing and scripting feel immediate rather than theoretical.",
      features: [
        "Real-time code execution sandbox",
        "Leaderboards for competitive progress",
        "Per-user progress tracking",
        "Authentication & session management",
        "REST APIs for content and submissions",
        "Fully responsive UI",
      ],
      stack: ["Python", "Django", "DRF", "JavaScript", "Tailwind CSS", "SQL"],
      github: "https://github.com/vicky91-01",
      demo: null,
      accent: "primary",
    },
    {
      slug: "eduveera-platform",
      name: "Eduveera Platform",
      tagline: "Education consulting platform",
      description:
        "A two-sided platform connecting students with education consultants, with dedicated dashboards for each role, automated email workflows, and an admin experience tuned for the team's day-to-day operations.",
      features: [
        "Dedicated student dashboard",
        "Dedicated consultant dashboard",
        "REST API-driven architecture",
        "Gmail API for automated communication",
        "Custom Jazzmin admin panel",
        "Authentication & workflow automation",
      ],
      stack: ["Django", "DRF", "Gmail API", "Jazzmin", "JavaScript", "SQL"],
      github: "https://github.com/vicky91-01",
      demo: null,
      accent: "accent",
    },
    {
      slug: "swiftchat",
      name: "SwiftChat",
      tagline: "Modern real-time chat application",
      description:
        "A real-time messaging app built on Django Channels, supporting live conversations with presence indicators and persistent message history — an exercise in WebSocket architecture and async backend design.",
      features: [
        "Live messaging over WebSockets",
        "Authentication",
        "Django Channels for async connections",
        "Online users / presence indicators",
        "Persistent message history",
        "Responsive design",
      ],
      stack: ["Django", "Django Channels", "WebSockets", "JavaScript", "Tailwind CSS"],
      github: "https://github.com/vicky91-01",
      demo: null,
      accent: "primary",
    },
  ],
  skills: {
    Languages: ["Python", "C++", "JavaScript", "C", "SQL"],
    Frontend: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "Bootstrap"],
    Backend: ["Django", "Django REST Framework", "REST API"],
    Database: ["SQLite", "SQL"],
    Tools: ["Git", "GitHub", "VS Code", "Docker"],
    "Core Subjects": [
      "DBMS",
      "Operating Systems",
      "Computer Networks",
      "Data Structures",
      "Algorithms",
      "Distributed Systems",
    ],
  },
  achievements: [
    {
      title: "450+ Coding Problems Solved",
      description: "Across LeetCode, GeeksforGeeks, and CodeChef — building fluency in data structures and algorithms.",
    },
    {
      title: "GirlScript Summer of Code Contributor",
      description: "Contributed to open-source projects as part of GSSoC, collaborating with a distributed contributor community.",
    },
    {
      title: "CodeChef Rating 1085 (1★)",
      description: "Competitive programming rating reflecting consistent practice on algorithmic problem-solving.",
    },
  ],
  certifications: [
    {
      name: "Oracle Cloud Infrastructure AI Foundations",
      issuer: "Oracle",
    },
    {
      name: "Microsoft Azure AI Fundamentals",
      issuer: "Microsoft",
    },
    {
      name: "Microsoft Azure Data Fundamentals",
      issuer: "Microsoft",
    },
  ],
  codingProfiles: [
    {
      platform: "LeetCode",
      handle: "Vicky9110",
      url: "https://leetcode.com/u/Vicky9110/",
    },
    {
      platform: "GeeksforGeeks",
      handle: "vickybazdeu",
      url: "https://www.geeksforgeeks.org/profile/vickybazdeu",
    },
    {
      platform: "CodeChef",
      handle: "vicky9110",
      url: "https://www.codechef.com/users/vicky9110",
    },
    {
      platform: "GitHub",
      handle: "vicky91-01",
      url: "https://github.com/vicky91-01",
    },
  ],
} as const;

export type Profile = typeof profile;
