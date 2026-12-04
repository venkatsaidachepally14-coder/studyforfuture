import type {
  CareerRecommendation,
  ChatMessage,
  DifficultyLevel,
  GeneratedCareerPlan,
  ProjectRecommendation,
  RoadmapModule,
  StudentProfile,
  WeeklyGoalItem,
} from "../types/career";

export type TrackKey = "class10-stem" | "class10-commerce" | "tech-web" | "tech-data" | "finance" | "general";

export function detectStudentTrack(profile: StudentProfile): TrackKey {
  const level = profile.educationLevel.toLowerCase();
  const text = [
    profile.academicStream,
    profile.currentQualification,
    profile.careerGoals,
    ...profile.interests,
    ...profile.existingSkills,
  ]
    .join(" ")
    .toLowerCase();

  if (level.includes("class 10")) {
    if (
      text.includes("commerce") ||
      text.includes("finance") ||
      text.includes("accounting") ||
      text.includes("business") ||
      text.includes("economics")
    ) {
      return "class10-commerce";
    }
    return "class10-stem";
  }

  if (
    text.includes("finance") ||
    text.includes("accounting") ||
    text.includes("b.com") ||
    text.includes("banking") ||
    text.includes("audit") ||
    text.includes("tax") ||
    text.includes("commerce") ||
    text.includes("bba")
  ) {
    return "finance";
  }

  if (
    text.includes("data") ||
    text.includes("machine learning") ||
    text.includes("analytics") ||
    text.includes("ai") ||
    text.includes("python")
  ) {
    if (!text.includes("web") && !text.includes("frontend") && !text.includes("react")) {
      return "tech-data";
    }
  }

  if (
    text.includes("web") ||
    text.includes("frontend") ||
    text.includes("react") ||
    text.includes("full-stack") ||
    text.includes("software") ||
    text.includes("computer") ||
    text.includes("b.tech") ||
    text.includes("coding")
  ) {
    return "tech-web";
  }

  return "general";
}

function buildClass10StemPlan(profile: StudentProfile): GeneratedCareerPlan {
  const recommendations: CareerRecommendation[] = [
    {
      id: "stream-pcm-cs",
      title: "Science Stream (PCM + Computer Science)",
      category: "Post-Class 10 Academic Stream",
      fitScore: 96,
      summary:
        "Combines Physics, Chemistry, and Mathematics with Computer Science—ideal for analytical learners aiming at engineering, software, or quantitative sciences.",
      whyItMatches: `Matches your Class 10 focus on ${profile.interests.slice(0, 3).join(", ")} and leverages your foundation in ${profile.existingSkills[0] || "analytical reasoning"}.`,
      requiredQualifications: [
        "Class 10 completion with strong Mathematics & Science fundamentals",
        "Class 11–12 NCERT Physics, Chemistry, Mathematics",
        "Optional Computer Science / Python elective",
      ],
      technicalSkills: ["Algebra & Calculus", "Mechanics & Optics", "Python Programming", "Quantitative Reasoning"],
      softSkills: ["Structured Problem Solving", "Consistency", "Scientific Inquiry"],
      careerOpportunities: [
        "B.Tech / B.E. Software or Core Engineering",
        "B.Sc. Data Science & Applied Mathematics",
        "Architecture, Aerospace & Robotics",
      ],
      entrySalaryRange: "Post-degree: ₹6L – ₹18L+ / yr",
      timeToReadiness: "2 Years (Class 11–12)",
      nextMilestone: "Select PCM + CS in Class 11 and master Quadratic Equations & Vectors",
    },
    {
      id: "stream-pcm-econ",
      title: "Science (PCM) with Economics / FinTech Track",
      category: "Interdisciplinary Academic Stream",
      fitScore: 89,
      summary:
        "Keeps all engineering and pure science doors open while introducing macroeconomics and statistical decision-making.",
      whyItMatches:
        "Pairs your mathematics interest with real-world economic modeling, keeping both tech and quantitative finance careers accessible.",
      requiredQualifications: [
        "Class 10 Mathematics & Science proficiency",
        "Class 11–12 Physics, Chemistry, Math + Economics",
      ],
      technicalSkills: ["Statistics & Probability", "Micro/Macroeconomics", "Spreadsheet Modeling", "Analytical Writing"],
      softSkills: ["Critical Evaluation", "Communication", "Decision Analysis"],
      careerOpportunities: [
        "Quantitative Finance & Actuarial Science",
        "Engineering + Product Management",
        "B.A./B.Sc. Economics Honors",
      ],
      entrySalaryRange: "Post-degree: ₹6L – ₹15L+ / yr",
      timeToReadiness: "2 Years (Class 11–12)",
      nextMilestone: "Compare Class 11 Economics syllabus with Computer Science electives",
    },
    {
      id: "stream-commerce-math",
      title: "Commerce with Applied Mathematics",
      category: "Alternative Quantitative Stream",
      fitScore: 81,
      summary:
        "Focuses on Accountancy, Business Studies, Economics, and Mathematics for students who enjoy numbers applied to business rather than physics/chemistry.",
      whyItMatches:
        "A strong alternative if you love Mathematics but prefer business, markets, and financial logic over laboratory sciences.",
      requiredQualifications: [
        "Class 10 Mathematics (Standard)",
        "Class 11–12 Accountancy, Economics, Business Studies & Math",
      ],
      technicalSkills: ["Financial Accounting", "Applied Mathematics", "Data Interpretation", "Excel Modeling"],
      softSkills: ["Commercial Awareness", "Attention to Detail", "Presentation"],
      careerOpportunities: ["Chartered Accountancy (CA)", "Corporate Finance & CFA", "Business Analytics"],
      entrySalaryRange: "Post-degree: ₹5L – ₹14L+ / yr",
      timeToReadiness: "2 Years (Class 11–12)",
      nextMilestone: "Review sample Class 11 Accountancy & Physics chapters to confirm preference",
    },
  ];

  const roadmap: RoadmapModule[] = [
    {
      id: "c10-b1",
      level: "Beginner",
      title: "Stream Clarity & Bridge Mathematics",
      description:
        "Bridge the gap between Class 10 arithmetic/algebra and Class 11 calculus, trigonometry, and coordinate geometry.",
      skillsToLearn: ["Trigonometric Identities", "Quadratic Equations", "Logarithms & Sets"],
      weeklyGoal: "Solve 25 bridge-level math problems and summarize 1 concept sheet",
      estimatedDuration: "3 weeks",
      resources: [
        {
          title: "Khan Academy Algebra II & Trigonometry",
          provider: "Khan Academy",
          url: "https://www.khanacademy.org/math/trigonometry",
          type: "Course",
        },
        {
          title: "NCERT Class 11 Mathematics Textbook",
          provider: "NCERT Official",
          url: "https://ncert.nic.in/textbook.php",
          type: "Documentation",
        },
      ],
    },
    {
      id: "c10-b2",
      level: "Beginner",
      title: "Foundational Physics Intuition & Lab Thinking",
      description:
        "Build visual understanding of vectors, kinematics, and units before starting dense Class 11 derivations.",
      skillsToLearn: ["Vectors & Scalars", "Kinematics Graphs", "Dimensional Analysis"],
      weeklyGoal: "Watch 2 interactive physics simulations and derive motion equations on paper",
      estimatedDuration: "3 weeks",
      resources: [
        {
          title: "PhET Interactive Physics Simulations",
          provider: "University of Colorado",
          url: "https://phet.colorado.edu/en/simulations/filter?subjects=physics",
          type: "Practice",
        },
      ],
    },
    {
      id: "c10-i1",
      level: "Intermediate",
      title: "Python & Algorithmic Problem Solving",
      description:
        "Learn how mathematical logic translates into code using loops, functions, and data visualization.",
      skillsToLearn: ["Python Control Flow", "Functions & Lists", "Plotting Equations"],
      weeklyGoal: "Write 3 small Python scripts solving math or physics formulas",
      estimatedDuration: "4 weeks",
      resources: [
        {
          title: "Python for Everybody",
          provider: "freeCodeCamp",
          url: "https://www.freecodecamp.org/learn/scientific-computing-with-python/",
          type: "Course",
        },
      ],
    },
    {
      id: "c10-i2",
      level: "Intermediate",
      title: "Competitive Aptitude & Olympiad Reasoning",
      description:
        "Sharpen multi-step logical thinking useful for JEE/BITS foundations, Olympiads, and scholarship exams.",
      skillsToLearn: ["Combinatorics", "Number Theory Basics", "Timed Problem Decomposition"],
      weeklyGoal: "Complete 1 timed 45-minute reasoning set and review every mistake",
      estimatedDuration: "4 weeks",
      resources: [
        {
          title: "Art of Problem Solving Community & Alcumus",
          provider: "AoPS",
          url: "https://artofproblemsolving.com/alcumus",
          type: "Practice",
        },
      ],
    },
    {
      id: "c10-a1",
      level: "Advanced",
      title: "Applied Calculus & Scientific Modeling",
      description:
        "Explore introductory derivatives and integrals to see how engineering and AI model real-world change.",
      skillsToLearn: ["Limits & Derivatives", "Area Under Curves", "Graphing Rates of Change"],
      weeklyGoal: "Complete 1 visual calculus module and graph 3 real functions",
      estimatedDuration: "4 weeks",
      resources: [
        {
          title: "Essence of Calculus Series",
          provider: "3Blue1Brown",
          url: "https://www.3blue1brown.com/topics/calculus",
          type: "Video",
        },
      ],
    },
    {
      id: "c10-a2",
      level: "Advanced",
      title: "Stream & College Roadmap Portfolio",
      description:
        "Document 2 STEM mini-projects, shortlist target Class 11 electives, and map entrance milestones early.",
      skillsToLearn: ["Project Documentation", "Academic Goal Planning", "Presentation Skills"],
      weeklyGoal: "Publish a clean 1-page summary of your Class 11 stream & skill plan",
      estimatedDuration: "2 weeks",
      resources: [
        {
          title: "GitHub Student Learning Resources",
          provider: "GitHub Education",
          url: "https://education.github.com/students",
          type: "Guide",
        },
      ],
    },
  ];

  const projects: ProjectRecommendation[] = [
    {
      id: "proj-c10-1",
      title: "Interactive Projectile & Kinematics Simulator",
      description:
        "Build a Python or web script that calculates flight time, max height, and plots trajectories for different launch angles.",
      difficulty: "Beginner",
      technologies: ["Python", "Matplotlib or Desmos", "Physics Formulas"],
      skillsGained: ["Trigonometry Application", "Kinematics", "Data Plotting"],
      estimatedTime: "1–2 weeks",
      implementationSteps: [
        "Write out horizontal and vertical velocity equations using sin(θ) and cos(θ).",
        "Create input variables for initial velocity and launch angle.",
        "Calculate coordinates (x, y) across 50 time intervals.",
        "Plot the curve and compare 30°, 45°, and 60° launch arcs.",
        "Write a 1-paragraph summary explaining why 45° maximizes horizontal range.",
      ],
    },
    {
      id: "proj-c10-2",
      title: "Personal Board Exam & Study Time Optimizer",
      description:
        "Design a structured spreadsheet or Python planner that allocates weekly study blocks based on chapter weightage and confidence score.",
      difficulty: "Intermediate",
      technologies: ["Spreadsheets / Python", "Weighted Scoring Logic"],
      skillsGained: ["Quantitative Modeling", "Prioritization", "Logical Rules"],
      estimatedTime: "2 weeks",
      implementationSteps: [
        "List all Class 10/11 subjects and key chapters in a structured table.",
        "Assign each chapter a weightage score (1–5) and current confidence rating (1–5).",
        "Compute a priority formula: Weightage × (6 - Confidence).",
        "Auto-generate top 5 focus chapters for the upcoming week.",
        "Track actual hours completed vs planned each Sunday.",
      ],
    },
    {
      id: "proj-c10-3",
      title: "Prime Numbers & Cryptography Explorer",
      description:
        "Explore how Class 10 number theory powers internet security by building a Sieve of Eratosthenes and basic Caesar/RSA demo.",
      difficulty: "Advanced",
      technologies: ["Python", "Modular Arithmetic", "Algorithms"],
      skillsGained: ["Number Theory", "Algorithmic Efficiency", "Applied Math"],
      estimatedTime: "2–3 weeks",
      implementationSteps: [
        "Implement the Sieve of Eratosthenes to find all primes up to 10,000.",
        "Measure runtime improvement compared to naive trial division.",
        "Build a modular exponentiation function for simple encryption/decryption.",
        "Document how large prime factorization protects modern digital payments.",
      ],
    },
  ];

  const weeklyGoals: WeeklyGoalItem[] = [
    {
      id: "wg-c10-1",
      title: "Compare Class 11 PCM + CS vs Economics syllabi and finalize stream choice",
      category: "Career Prep",
      completed: false,
    },
    {
      id: "wg-c10-2",
      title: "Complete 2 visual trigonometry & vector modules on Khan Academy / PhET",
      category: "Learning",
      completed: false,
    },
    {
      id: "wg-c10-3",
      title: "Start step 1–3 of the Projectile & Kinematics Simulator project",
      category: "Project",
      completed: false,
    },
    {
      id: "wg-c10-4",
      title: "Practice 1 timed logical reasoning worksheet (30 minutes)",
      category: "Learning",
      completed: false,
    },
  ];

  return {
    source: "rule-engine",
    headline: `Post-Class 10 Stream & STEM Roadmap for ${profile.name}`,
    advisorSummary:
      "Because you are in Class 10 with strong interests in Mathematics and Science, your highest-leverage decision is choosing Science (PCM) with Computer Science or Economics. This keeps engineering, data science, and quantitative finance open while building coding and problem-solving depth early.",
    recommendations,
    selectedCareerId: recommendations[0].id,
    roadmap,
    projects,
    weeklyGoals,
    generatedAt: new Date().toISOString(),
  };
}

function buildTechWebPlan(profile: StudentProfile): GeneratedCareerPlan {
  const recommendations: CareerRecommendation[] = [
    {
      id: "career-frontend-react",
      title: "Frontend / Full-Stack Web Developer",
      category: "Software Engineering",
      fitScore: 95,
      summary:
        "Designs and builds responsive web applications using HTML, CSS, JavaScript, TypeScript, React, and modern REST/Node APIs.",
      whyItMatches: `Directly aligns with your ${profile.currentQualification} background, interest in ${profile.interests.slice(0, 3).join(", ")}, and builds smoothly upon ${profile.existingSkills.join(", ") || "your programming fundamentals"}.`,
      requiredQualifications: [
        "B.Tech / B.E. CS/IT (in progress) or equivalent portfolio",
        "GitHub profile with 3+ deployed web projects",
        "Solid understanding of Data Structures & Web fundamentals",
      ],
      technicalSkills: ["HTML5 & CSS3", "JavaScript (ES6+)", "React & TypeScript", "Tailwind CSS", "REST APIs & Git"],
      softSkills: ["Product Empathy", "Technical Communication", "Debugging Patience"],
      careerOpportunities: [
        "Frontend Developer Intern",
        "Full-Stack Engineering Intern",
        "Associate Software Engineer (UI)",
      ],
      entrySalaryRange: "₹6L – ₹14L / yr (Intern: ₹15k–₹45k/mo)",
      timeToReadiness: "16–20 Weeks",
      nextMilestone: "Complete Semantic HTML, Modern CSS Grid/Flexbox, and JavaScript DOM modules",
    },
    {
      id: "career-ui-engineer",
      title: "Product & UI Engineer",
      category: "Design Engineering",
      fitScore: 88,
      summary:
        "Bridges visual design systems, accessibility, and interactive frontend engineering to craft high-craft user experiences.",
      whyItMatches:
        "Ideal if you enjoy combining visual polish and user interaction with clean React component architecture.",
      requiredQualifications: [
        "Strong portfolio showcasing interactive UI components",
        "Knowledge of WCAG accessibility and responsive layout systems",
      ],
      technicalSkills: ["React", "CSS Architecture", "Accessibility (a11y)", "Figma-to-Code", "Animation Performance"],
      softSkills: ["Visual Taste", "User-Centric Thinking", "Cross-team Collaboration"],
      careerOpportunities: ["UI Engineer Intern", "Design Systems Developer", "Frontend Product Engineer"],
      entrySalaryRange: "₹6L – ₹15L / yr",
      timeToReadiness: "18 Weeks",
      nextMilestone: "Build an accessible component library with keyboard navigation",
    },
    {
      id: "career-backend-node",
      title: "Backend & API Software Engineer",
      category: "Systems & Cloud",
      fitScore: 82,
      summary:
        "Builds reliable server APIs, databases, authentication systems, and scalable cloud services using Node.js, TypeScript, and SQL.",
      whyItMatches:
        "Complements your C++/CS coursework with practical server-side web architecture and database modeling.",
      requiredQualifications: [
        "B.Tech CS core subjects (DBMS, OS, Computer Networks)",
        "Experience building REST APIs with SQL/NoSQL",
      ],
      technicalSkills: ["Node.js & Express", "PostgreSQL / SQL", "Authentication & Security", "API Design", "Docker Basics"],
      softSkills: ["Systems Thinking", "Documentation", "Reliability Mindset"],
      careerOpportunities: ["Backend Developer Intern", "API Platform Engineer", "SDE-1 (Backend)"],
      entrySalaryRange: "₹7L – ₹16L / yr",
      timeToReadiness: "20–24 Weeks",
      nextMilestone: "Build an authenticated REST API with persistent database storage",
    },
  ];

  const roadmap: RoadmapModule[] = [
    {
      id: "web-b1",
      level: "Beginner",
      title: "Semantic HTML5 & Modern Responsive CSS",
      description:
        "Master clean document semantics, Flexbox, CSS Grid, and mobile-first responsive layouts without relying on guesswork.",
      skillsToLearn: ["Semantic HTML5", "CSS Flexbox & Grid", "Responsive Breakpoints", "Accessibility Basics"],
      weeklyGoal: "Build 2 responsive landing sections using pure HTML5 and CSS Grid/Flexbox",
      estimatedDuration: "3 weeks",
      resources: [
        {
          title: "Responsive Web Design Certification",
          provider: "freeCodeCamp",
          url: "https://www.freecodecamp.org/learn/2022/responsive-web-design/",
          type: "Course",
        },
        {
          title: "MDN Web Docs: CSS Layout",
          provider: "MDN",
          url: "https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout",
          type: "Documentation",
        },
      ],
    },
    {
      id: "web-b2",
      level: "Beginner",
      title: "JavaScript (ES6+), DOM & Async Programming",
      description:
        "Turn your C++/programming basics into browser fluency: closures, array methods, fetch API, Promises, and DOM state.",
      skillsToLearn: ["ES6+ Syntax", "Array Methods (map/filter/reduce)", "Async/Await & Fetch", "Git & GitHub"],
      weeklyGoal: "Build an interactive quiz or weather app consuming a public REST API",
      estimatedDuration: "4 weeks",
      resources: [
        {
          title: "The Modern JavaScript Tutorial",
          provider: "JavaScript.info",
          url: "https://javascript.info/",
          type: "Documentation",
        },
        {
          title: "JavaScript Algorithms and Data Structures",
          provider: "freeCodeCamp",
          url: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/",
          type: "Practice",
        },
      ],
    },
    {
      id: "web-i1",
      level: "Intermediate",
      title: "React, Component Architecture & Tailwind CSS",
      description:
        "Learn declarative UI thinking, reusable components, hooks (useState, useEffect, custom hooks), and rapid styling with Tailwind CSS.",
      skillsToLearn: ["React Hooks", "Component Composition", "Tailwind CSS", "Client-Side Routing"],
      weeklyGoal: "Convert a multi-view app into modular React components with persistent localStorage",
      estimatedDuration: "4 weeks",
      resources: [
        {
          title: "Official React Documentation (Learn React)",
          provider: "React.dev",
          url: "https://react.dev/learn",
          type: "Documentation",
        },
        {
          title: "Tailwind CSS Documentation",
          provider: "Tailwind Labs",
          url: "https://tailwindcss.com/docs",
          type: "Documentation",
        },
      ],
    },
    {
      id: "web-i2",
      level: "Intermediate",
      title: "TypeScript & Production State Management",
      description:
        "Eliminate runtime bugs with static typing, typed API responses, form validation, and clean folder structure.",
      skillsToLearn: ["TypeScript Interfaces & Generics", "Typed Props & Hooks", "Form Validation"],
      weeklyGoal: "Refactor your React portfolio project strictly into TypeScript with zero `any` types",
      estimatedDuration: "3 weeks",
      resources: [
        {
          title: "TypeScript Handbook",
          provider: "TypeScriptLang",
          url: "https://www.typescriptlang.org/docs/handbook/intro.html",
          type: "Documentation",
        },
      ],
    },
    {
      id: "web-a1",
      level: "Advanced",
      title: "Full-Stack APIs, Databases & Authentication",
      description:
        "Connect your frontend to Node.js/Express backends, SQL/Postgres databases, and secure user authentication.",
      skillsToLearn: ["REST API Design", "Node.js & Express", "SQL Basics", "Auth & Input Validation"],
      weeklyGoal: "Deploy a full-stack CRUD application with a live backend endpoint",
      estimatedDuration: "4 weeks",
      resources: [
        {
          title: "Full Stack Open",
          provider: "University of Helsinki",
          url: "https://fullstackopen.com/en/",
          type: "Course",
        },
      ],
    },
    {
      id: "web-a2",
      level: "Advanced",
      title: "DSA, Testing & Internship Interview Readiness",
      description:
        "Pair practical project deployment with arrays/trees/hashmaps practice, unit tests, and mock technical interviews.",
      skillsToLearn: ["Core DSA Patterns", "Web Performance", "GitHub Portfolio Polish", "Mock Interviews"],
      weeklyGoal: "Solve 10 medium/easy array & string problems and polish 2 pinned GitHub repos",
      estimatedDuration: "4 weeks",
      resources: [
        {
          title: "NeetCode Practice Roadmap",
          provider: "NeetCode",
          url: "https://neetcode.io/roadmap",
          type: "Practice",
        },
      ],
    },
  ];

  const projects: ProjectRecommendation[] = [
    {
      id: "proj-web-1",
      title: "Responsive Developer Portfolio & Case-Study Hub",
      description:
        "Build a fast, accessible personal site using HTML, Tailwind CSS, and React with filterable project cards and a validated contact form.",
      difficulty: "Beginner",
      technologies: ["HTML5", "CSS3 / Tailwind", "JavaScript / React", "GitHub Pages"],
      skillsGained: ["Responsive Grid Layout", "Semantic HTML", "Deployment Workflow"],
      estimatedTime: "1–2 weeks",
      implementationSteps: [
        "Wireframe hero, projects grid, skills overview, and contact sections.",
        "Build semantic HTML structure with keyboard-accessible navigation.",
        "Style mobile-first layouts using Flexbox and CSS Grid.",
        "Add category filter buttons for projects and validate form inputs.",
        "Deploy live on Vercel or GitHub Pages and add the URL to your resume.",
      ],
    },
    {
      id: "proj-web-2",
      title: "Internship & Coding Application Tracker",
      description:
        "Create a React + TypeScript productivity app to track company applications, interview stages, deadlines, and notes with search & status filters.",
      difficulty: "Intermediate",
      technologies: ["React", "TypeScript", "Tailwind CSS", "LocalStorage / REST API"],
      skillsGained: ["CRUD State Management", "TypeScript Interfaces", "Data Filtering & Sorting"],
      estimatedTime: "2–3 weeks",
      implementationSteps: [
        "Define TypeScript interfaces for ApplicationStatus, CompanyEntry, and InterviewStage.",
        "Create an interactive form with date and URL validation.",
        "Implement search, status tabs (Applied, OA, Interview, Offer), and summary counters.",
        "Persist state safely and add JSON/CSV export for backup.",
        "Write a clear README with screenshots and setup instructions.",
      ],
    },
    {
      id: "proj-web-3",
      title: "Full-Stack Campus Study & Peer Quiz Platform",
      description:
        "Develop a multi-user web app with Express API endpoints, timed quizzes, leaderboard analytics, and persisted user progress.",
      difficulty: "Advanced",
      technologies: ["React", "TypeScript", "Node.js", "Express", "SQLite/PostgreSQL"],
      skillsGained: ["Full-Stack Integration", "API Validation", "Database Schema Design"],
      estimatedTime: "3–4 weeks",
      implementationSteps: [
        "Design REST API routes for quizzes, submissions, and score calculation.",
        "Build server-side input validation and structured error responses.",
        "Create a timed React quiz interface with progress indicators.",
        "Display performance analytics per topic and deploy the full-stack app.",
      ],
    },
  ];

  const weeklyGoals: WeeklyGoalItem[] = [
    {
      id: "wg-web-1",
      title: "Complete Semantic HTML5 & Flexbox/Grid exercises",
      category: "Learning",
      completed: false,
    },
    {
      id: "wg-web-2",
      title: "Push 3 clean commits to GitHub for your Portfolio Hub project",
      category: "Project",
      completed: false,
    },
    {
      id: "wg-web-3",
      title: "Solve 5 JavaScript array & string problems",
      category: "Learning",
      completed: false,
    },
    {
      id: "wg-web-4",
      title: "Update resume Skills & Projects section and apply to 3 internships",
      category: "Career Prep",
      completed: false,
    },
  ];

  return {
    source: "rule-engine",
    headline: `Sequenced Web Engineering & Internship Plan for ${profile.name}`,
    advisorSummary:
      "With a B.Tech CS foundation and beginner programming skills, the fastest route to a strong internship is a strict sequence: HTML5 & CSS Layout → Modern JavaScript & DOM → React & TypeScript → Full-Stack APIs & 2–3 deployed projects.",
    recommendations,
    selectedCareerId: recommendations[0].id,
    roadmap,
    projects,
    weeklyGoals,
    generatedAt: new Date().toISOString(),
  };
}

function buildFinancePlan(profile: StudentProfile): GeneratedCareerPlan {
  const recommendations: CareerRecommendation[] = [
    {
      id: "career-fin-analyst",
      title: "Corporate Financial Analyst (FP&A)",
      category: "Corporate Finance",
      fitScore: 95,
      summary:
        "Analyzes company financial statements, builds forecasting & valuation models, and guides management on budgeting and capital allocation.",
      whyItMatches: `Directly translates your ${profile.currentQualification} degree and interest in ${profile.interests.slice(0, 3).join(", ")} into high-demand corporate roles.`,
      requiredQualifications: [
        "B.Com / BBA Finance graduate",
        "Optional boost: CFA Level 1, FMVA, or MBA Finance",
      ],
      technicalSkills: ["3-Statement Modeling", "Advanced MS Excel", "DCF & Ratio Analysis", "Power BI / SQL Basics"],
      softSkills: ["Executive Storytelling", "Commercial Judgment", "Attention to Detail"],
      careerOpportunities: [
        "Junior Financial Analyst",
        "FP&A Associate",
        "Valuation & Equity Research Trainee",
      ],
      entrySalaryRange: "₹4.5L – ₹9.5L / yr",
      timeToReadiness: "12–16 Weeks",
      nextMilestone: "Master Excel lookup/pivot workflows and build one 3-statement company model",
    },
    {
      id: "career-audit-acc",
      title: "Corporate Accountant & Audit Associate",
      category: "Accounting & Assurance",
      fitScore: 90,
      summary:
        "Manages general ledger integrity, GST/tax compliance, statutory audits, and monthly financial close across organizations or Big-4 firms.",
      whyItMatches:
        "Builds directly upon your accounting and Tally foundation with clear progression toward CA, ACCA, or CPA credentials.",
      requiredQualifications: [
        "B.Com in Accounting & Finance",
        "Knowledge of Ind-AS / GAAP, GST, and TDS compliance",
      ],
      technicalSkills: ["TallyPrime / SAP FICO", "GST & Tax Reconciliation", "Financial Statement Audit", "Excel"],
      softSkills: ["Ethical Rigor", "Deadline Discipline", "Client Communication"],
      careerOpportunities: ["Audit Associate (Big 4 / Mid-tier)", "Accounts Executive", "Tax Analyst"],
      entrySalaryRange: "₹3.8L – ₹7.5L / yr",
      timeToReadiness: "8–12 Weeks",
      nextMilestone: "Complete a simulated GST reconciliation and trial balance close workflow",
    },
    {
      id: "career-banking-ops",
      title: "Banking & Credit Risk Operations Analyst",
      category: "Banking & Financial Services",
      fitScore: 84,
      summary:
        "Evaluates SME/retail creditworthiness, monitors treasury workflows, and maintains regulatory compliance inside commercial banks and FinTechs.",
      whyItMatches:
        "Combines accounting literacy with structured risk evaluation—an active hiring avenue for commerce graduates.",
      requiredQualifications: [
        "B.Com / Commerce graduate",
        "Optional NISM / IIBF banking certifications",
      ],
      technicalSkills: ["Credit Ratio Analysis", "KYC/AML Compliance", "Cash Flow Assessment", "Excel & MIS Reporting"],
      softSkills: ["Analytical Objectivity", "Stakeholder Coordination", "Clear Reporting"],
      careerOpportunities: ["Credit Analyst Trainee", "Banking Operations Officer", "FinTech Risk Associate"],
      entrySalaryRange: "₹4L – ₹8L / yr",
      timeToReadiness: "10–14 Weeks",
      nextMilestone: "Practice evaluating DSCR and working capital ratios on sample SME balance sheets",
    },
  ];

  const roadmap: RoadmapModule[] = [
    {
      id: "fin-b1",
      level: "Beginner",
      title: "Advanced Excel & Financial Data Hygiene",
      description:
        "Move beyond basic spreadsheets to XLOOKUP, INDEX/MATCH, Pivot Tables, dynamic financial formatting, and keyboard speed.",
      skillsToLearn: ["XLOOKUP & INDEX/MATCH", "Pivot Tables & Slicers", "Variance Formulas", "Clean Model Layout"],
      weeklyGoal: "Clean a 500-row expense dataset and build an automated Pivot summary",
      estimatedDuration: "3 weeks",
      resources: [
        {
          title: "Excel Crash Course for Finance",
          provider: "Corporate Finance Institute",
          url: "https://corporatefinanceinstitute.com/course/excel-crash-course-for-finance/",
          type: "Course",
        },
      ],
    },
    {
      id: "fin-b2",
      level: "Beginner",
      title: "Financial Statement & Ratio Analysis",
      description:
        "Connect Income Statements, Balance Sheets, and Cash Flow Statements to diagnose profitability, liquidity, and solvency.",
      skillsToLearn: ["3-Statement Linkages", "ROE / ROCE / EBITDA Margins", "Working Capital Cycle"],
      weeklyGoal: "Download 1 listed company's annual report and compute 10 core financial ratios",
      estimatedDuration: "3 weeks",
      resources: [
        {
          title: "Accounting & Financial Statement Fundamentals",
          provider: "Corporate Finance Institute",
          url: "https://corporatefinanceinstitute.com/resources/accounting/",
          type: "Guide",
        },
      ],
    },
    {
      id: "fin-i1",
      level: "Intermediate",
      title: "3-Statement Financial Modeling & Forecasting",
      description:
        "Build dynamic multi-year revenue, cost, working capital, and debt schedules from scratch in Excel.",
      skillsToLearn: ["Revenue Drivers", "Depreciation & CapEx Schedules", "Sensitivity Tables"],
      weeklyGoal: "Complete a 3-year forecast model with best/base/worst case scenarios",
      estimatedDuration: "4 weeks",
      resources: [
        {
          title: "Financial Modeling Guidelines",
          provider: "Corporate Finance Institute",
          url: "https://corporatefinanceinstitute.com/resources/financial-modeling/",
          type: "Guide",
        },
      ],
    },
    {
      id: "fin-i2",
      level: "Intermediate",
      title: "Corporate Valuation (DCF & Trading Comps)",
      description:
        "Learn Time Value of Money, WACC, terminal value, and EV/EBITDA multiples used in equity research and corporate finance.",
      skillsToLearn: ["Discounted Cash Flow (DCF)", "WACC Calculation", "EV/EBITDA & P/E Comps"],
      weeklyGoal: "Build a 1-page valuation summary comparing 3 peer companies in the same sector",
      estimatedDuration: "4 weeks",
      resources: [
        {
          title: "Valuation & Corporate Finance Lectures",
          provider: "Aswath Damodaran (NYU Stern)",
          url: "https://pages.stern.nyu.edu/~adamodar/",
          type: "Course",
        },
      ],
    },
    {
      id: "fin-a1",
      level: "Advanced",
      title: "SQL & Power BI for Finance Analytics",
      description:
        "Stand out from standard B.Com applicants by querying large transaction tables with SQL and building executive BI dashboards.",
      skillsToLearn: ["SQL Joins & Aggregations", "Power BI DAX Basics", "Automated MIS Dashboards"],
      weeklyGoal: "Complete 15 SQL finance queries and design a 1-screen P&L executive dashboard",
      estimatedDuration: "3 weeks",
      resources: [
        {
          title: "Interactive SQL Lessons",
          provider: "SQLBolt",
          url: "https://sqlbolt.com/",
          type: "Practice",
        },
      ],
    },
    {
      id: "fin-a2",
      level: "Advanced",
      title: "Regulatory Compliance, Certifications & Case Prep",
      description:
        "Consolidate GST/Tax compliance knowledge, prepare an equity/credit pitch memo, and practice finance technical interviews.",
      skillsToLearn: ["NISM / CFA Pathway Planning", "Investment Memo Writing", "Technical Finance Interviews"],
      weeklyGoal: "Write a 2-page equity or credit analysis memo to attach to job applications",
      estimatedDuration: "3 weeks",
      resources: [
        {
          title: "NISM Certification Programs",
          provider: "NISM Official",
          url: "https://www.nism.ac.in/",
          type: "Guide",
        },
      ],
    },
  ];

  const projects: ProjectRecommendation[] = [
    {
      id: "proj-fin-1",
      title: "3-Statement Forecast & DCF Valuation Model",
      description:
        "Analyze a publicly traded FMCG or IT company using its real annual report, project 5-year cash flows, and compute fair share value.",
      difficulty: "Intermediate",
      technologies: ["MS Excel", "Annual Report Data", "DCF & Sensitivity Analysis"],
      skillsGained: ["Financial Modeling", "Valuation", "Scenario Testing"],
      estimatedTime: "2–3 weeks",
      implementationSteps: [
        "Download 3 years of historical Income Statement and Balance Sheet data from official filings.",
        "Normalize historical margins, asset turnover, and working capital days.",
        "Build 5-year projections linked cleanly across all 3 statements.",
        "Calculate Free Cash Flow to Firm (FCFF), WACC, and Terminal Value.",
        "Add a 2-variable sensitivity table for WACC vs Terminal Growth Rate.",
      ],
    },
    {
      id: "proj-fin-2",
      title: "SME Cash Flow, GST & Budget Variance Dashboard",
      description:
        "Build an automated monthly MIS workbook tracking budgeted vs actual expenses, receivables aging, and GST input tax credit reconciliation.",
      difficulty: "Beginner",
      technologies: ["MS Excel / Power BI", "Pivot Tables", "Accounting Schedules"],
      skillsGained: ["MIS Reporting", "Variance Analysis", "Receivables Management"],
      estimatedTime: "1–2 weeks",
      implementationSteps: [
        "Create a realistic 6-month ledger table of invoices, expenses, and payment dates.",
        "Use SUMIFS and Pivot Tables to compute Budget vs Actual variance by department.",
        "Classify unpaid customer invoices into 0–30, 31–60, and 60+ day aging buckets.",
        "Summarize monthly Net Operating Cash Flow on a clean executive summary tab.",
      ],
    },
    {
      id: "proj-fin-3",
      title: "Corporate Credit Risk & Banking Scorecard",
      description:
        "Design a structured credit evaluation template scoring Debt Service Coverage Ratio (DSCR), Current Ratio, and Interest Coverage for loan underwriting.",
      difficulty: "Advanced",
      technologies: ["Excel / SQL", "Credit Ratios", "Risk Weighting"],
      skillsGained: ["Credit Underwriting", "Risk Assessment", "Executive Memo Writing"],
      estimatedTime: "2 weeks",
      implementationSteps: [
        "Select 3 sample corporate borrowers with varying leverage profiles.",
        "Compute Current Ratio, Debt-to-Equity, Interest Coverage, and DSCR.",
        "Assign weighted risk bands (Low / Moderate / Watchlist) using transparent rules.",
        "Write a concise 1-page Credit Committee recommendation summarizing key risks.",
      ],
    },
  ];

  const weeklyGoals: WeeklyGoalItem[] = [
    {
      id: "wg-fin-1",
      title: "Complete Excel lookup & Pivot Table drills for finance workflows",
      category: "Learning",
      completed: false,
    },
    {
      id: "wg-fin-2",
      title: "Pull 3 years of financial statements for your target DCF valuation company",
      category: "Project",
      completed: false,
    },
    {
      id: "wg-fin-3",
      title: "Review 3-statement linkages and Working Capital interview questions",
      category: "Career Prep",
      completed: false,
    },
    {
      id: "wg-fin-4",
      title: "Shortlist 5 entry-level Financial Analyst or Audit roles to apply this week",
      category: "Career Prep",
      completed: false,
    },
  ];

  return {
    source: "rule-engine",
    headline: `Corporate Finance & Accounting Launchpad for ${profile.name}`,
    advisorSummary:
      "With a B.Com background and strong interest in Finance & Accounting, you can differentiate yourself quickly by pairing accounting fundamentals with hands-on Excel 3-statement modeling, DCF valuation, and basic SQL/BI reporting.",
    recommendations,
    selectedCareerId: recommendations[0].id,
    roadmap,
    projects,
    weeklyGoals,
    generatedAt: new Date().toISOString(),
  };
}

function buildDataOrGeneralPlan(profile: StudentProfile, track: TrackKey): GeneratedCareerPlan {
  const isData = track === "tech-data";
  const primaryInterest = profile.interests[0] || "Problem Solving";

  const recommendations: CareerRecommendation[] = isData
    ? [
        {
          id: "career-data-analyst",
          title: "Data Analyst & Business Intelligence Specialist",
          category: "Data & Analytics",
          fitScore: 94,
          summary:
            "Transforms raw datasets into actionable insights using SQL, Python, statistics, and interactive BI dashboards.",
          whyItMatches: `Matches your interest in ${profile.interests.slice(0, 3).join(", ")} and connects directly to quantitative decision-making.`,
          requiredQualifications: ["Undergraduate degree or strong analytical portfolio", "SQL & Python proficiency"],
          technicalSkills: ["SQL", "Python (Pandas)", "Statistics", "Power BI / Tableau", "Data Cleaning"],
          softSkills: ["Analytical Storytelling", "Curiosity", "Stakeholder Alignment"],
          careerOpportunities: ["Data Analyst Intern", "BI Developer", "Product Analytics Associate"],
          entrySalaryRange: "₹5.5L – ₹12L / yr",
          timeToReadiness: "14–18 Weeks",
          nextMilestone: "Complete SQL joins/aggregations and clean 1 real public dataset in Python",
        },
        {
          id: "career-ml-eng",
          title: "Applied AI & Machine Learning Engineer",
          category: "Artificial Intelligence",
          fitScore: 86,
          summary:
            "Builds predictive models, evaluation pipelines, and intelligent software features powered by machine learning.",
          whyItMatches: "Expands your analytical foundation into statistical modeling and applied AI systems.",
          requiredQualifications: ["Linear Algebra & Probability", "Python & ML Libraries (scikit-learn)"],
          technicalSkills: ["Python", "Scikit-Learn", "Probability & Linear Algebra", "Model Evaluation"],
          softSkills: ["Experimental Rigor", "Technical Writing", "Hypothesis Testing"],
          careerOpportunities: ["ML Engineering Intern", "Junior AI Developer", "Data Scientist Trainee"],
          entrySalaryRange: "₹7L – ₹16L / yr",
          timeToReadiness: "20–24 Weeks",
          nextMilestone: "Train and evaluate a baseline regression/classification model on clean data",
        },
      ]
    : [
        {
          id: "career-product-ops",
          title: `${primaryInterest} & Digital Operations Specialist`,
          category: "Modern Career Track",
          fitScore: 90,
          summary: `Combines your ${profile.academicStream || profile.educationLevel} background with structured digital workflows, research, and execution in ${primaryInterest}.`,
          whyItMatches: `Tailored around your stated goal ("${profile.careerGoals.slice(0, 90)}") and your ${profile.preferredLearningStyle} style.`,
          requiredQualifications: [
            profile.currentQualification || profile.educationLevel,
            "2+ documented applied projects",
          ],
          technicalSkills: ["Structured Research", "Spreadsheets & Data Literacy", "Domain Tools", "Project Documentation"],
          softSkills: ["Communication", "Ownership", "Adaptability"],
          careerOpportunities: ["Program/Operations Intern", "Junior Analyst", "Associate Specialist"],
          entrySalaryRange: "₹4L – ₹9L / yr",
          timeToReadiness: "12–16 Weeks",
          nextMilestone: "Complete core foundational skills and start your first portfolio case study",
        },
        {
          id: "career-business-analyst",
          title: "Business & Strategy Analyst",
          category: "Strategy & Operations",
          fitScore: 84,
          summary:
            "Breaks down organizational challenges using market research, structured metrics, and clear stakeholder recommendations.",
          whyItMatches: "Provides versatile analytical leverage across tech, commerce, and consulting teams.",
          requiredQualifications: ["Undergraduate degree in any analytical discipline", "Spreadsheet & SQL literacy"],
          technicalSkills: ["Process Mapping", "SQL / Excel", "KPI Design", "Executive Presentations"],
          softSkills: ["Structured Thinking", "Active Listening", "Persuasion"],
          careerOpportunities: ["Business Analyst Intern", "Management Trainee", "Operations Associate"],
          entrySalaryRange: "₹4.5L – ₹10L / yr",
          timeToReadiness: "14 Weeks",
          nextMilestone: "Write a 2-page case teardown analyzing a real product's growth metrics",
        },
      ];

  const roadmap: RoadmapModule[] = [
    {
      id: "gen-b1",
      level: "Beginner",
      title: isData ? "SQL Foundations & Relational Thinking" : `Core Foundations in ${primaryInterest}`,
      description: isData
        ? "Learn SELECT, WHERE, GROUP BY, and JOIN queries to extract accurate metrics from real databases."
        : `Build strong conceptual fluency in ${primaryInterest} fundamentals and structured problem framing.`,
      skillsToLearn: isData
        ? ["SQL Queries", "JOINs & Aggregations", "Data Types"]
        : ["Domain Terminology", "Structured Note-Taking", "Core Frameworks"],
      weeklyGoal: "Complete 2 foundational lessons and summarize key takeaways",
      estimatedDuration: "3 weeks",
      resources: [
        {
          title: isData ? "SQLBolt Interactive Exercises" : "Coursera Career Foundations",
          provider: isData ? "SQLBolt" : "Coursera",
          url: isData ? "https://sqlbolt.com/" : "https://www.coursera.org/",
          type: "Practice",
        },
      ],
    },
    {
      id: "gen-b2",
      level: "Beginner",
      title: "Quantitative Literacy & Spreadsheet Mastery",
      description:
        "Use spreadsheets cleanly to organize datasets, compute KPIs, and visualize trends without manual errors.",
      skillsToLearn: ["Pivot Tables", "Lookup Functions", "Charting Best Practices"],
      weeklyGoal: "Analyze 1 public dataset and produce 3 clean summary charts",
      estimatedDuration: "3 weeks",
      resources: [
        {
          title: "Khan Academy Statistics & Probability",
          provider: "Khan Academy",
          url: "https://www.khanacademy.org/math/statistics-probability",
          type: "Course",
        },
      ],
    },
    {
      id: "gen-i1",
      level: "Intermediate",
      title: isData ? "Python Data Analysis (Pandas & Visualization)" : "Applied Tooling & Portfolio Case Studies",
      description: isData
        ? "Clean messy CSV datasets, handle missing values, and build exploratory analysis notebooks."
        : `Apply your ${primaryInterest} concepts to real-world scenarios using industry-standard tools.`,
      skillsToLearn: isData
        ? ["Pandas DataFrames", "Data Cleaning", "Exploratory Charts"]
        : ["Workflow Automation", "Case Study Analysis", "Peer Review"],
      weeklyGoal: "Publish 1 complete exploratory notebook or structured case teardown",
      estimatedDuration: "4 weeks",
      resources: [
        {
          title: isData ? "Kaggle Learn Data Analysis" : "LinkedIn Learning / Open Guides",
          provider: isData ? "Kaggle" : "Harvard Business Review / Open",
          url: isData ? "https://www.kaggle.com/learn" : "https://www.coursera.org/browse/business",
          type: "Course",
        },
      ],
    },
    {
      id: "gen-i2",
      level: "Intermediate",
      title: "Dashboards & Executive Storytelling",
      description:
        "Translate technical analysis into clear, decision-ready narratives for hiring managers and non-technical peers.",
      skillsToLearn: ["KPI Hierarchy", "Visual Clarity", "Insight Framing"],
      weeklyGoal: "Present a 3-slide findings summary of your latest project",
      estimatedDuration: "3 weeks",
      resources: [
        {
          title: "Data Visualization Principles",
          provider: "Kaggle",
          url: "https://www.kaggle.com/learn/data-visualization",
          type: "Course",
        },
      ],
    },
    {
      id: "gen-a1",
      level: "Advanced",
      title: "Capstone Project & Real-World Validation",
      description:
        "Design an end-to-end capstone addressing a real industry problem in your chosen field.",
      skillsToLearn: ["End-to-End Execution", "Edge-Case Handling", "Documentation"],
      weeklyGoal: "Complete your capstone project and write a clear public README",
      estimatedDuration: "4 weeks",
      resources: [
        {
          title: "GitHub Portfolio Guide",
          provider: "GitHub",
          url: "https://docs.github.com/en/get-started",
          type: "Documentation",
        },
      ],
    },
    {
      id: "gen-a2",
      level: "Advanced",
      title: "Interview Drills & Opportunity Outreach",
      description:
        "Refine your resume, practice domain + HR questions, and apply consistently to targeted internships or graduate roles.",
      skillsToLearn: ["STAR Behavioral Answers", "Technical Drills", "Cold Outreach"],
      weeklyGoal: "Complete 2 mock interviews and submit 5 tailored applications",
      estimatedDuration: "3 weeks",
      resources: [
        {
          title: "Career Preparation Guides",
          provider: "Indeed Career Guide",
          url: "https://www.indeed.com/career-advice",
          type: "Guide",
        },
      ],
    },
  ];

  const projects: ProjectRecommendation[] = [
    {
      id: "proj-gen-1",
      title: isData ? "E-Commerce Cohort & Retention SQL Analysis" : `${primaryInterest} Market & Workflow Benchmark`,
      description: isData
        ? "Query a multi-table retail dataset to uncover monthly retention, top product categories, and customer lifetime value."
        : `Research 3 leading organizations in ${primaryInterest}, map their core workflow, and propose a concrete efficiency improvement.`,
      difficulty: "Beginner",
      technologies: isData ? ["SQL", "Spreadsheets", "Data Visualization"] : ["Spreadsheets", "Research Frameworks", "Slide Deck"],
      skillsGained: ["Metric Definition", "Structured Synthesis", "Clear Reporting"],
      estimatedTime: "1–2 weeks",
      implementationSteps: [
        "Define 3 clear business questions before looking at the data.",
        "Gather and clean source metrics in a structured table.",
        "Calculate comparative benchmarks and identify anomalies.",
        "Summarize insights in a 1-page executive brief.",
      ],
    },
    {
      id: "proj-gen-2",
      title: isData ? "Interactive Hiring & Salary Trend Explorer" : "End-to-End Operations KPI Dashboard",
      description:
        "Clean public survey or operational data and build an interactive multi-filter dashboard highlighting key drivers.",
      difficulty: "Intermediate",
      technologies: isData ? ["Python", "Pandas", "Power BI / Streamlit"] : ["Excel / Power BI", "KPI Modeling"],
      skillsGained: ["Data Cleaning", "Visual Storytelling", "Interactive Filtering"],
      estimatedTime: "2–3 weeks",
      implementationSteps: [
        "Import raw CSV records and standardize missing or inconsistent fields.",
        "Compute 4 core KPIs (averages, medians, growth rates).",
        "Design clean charts avoiding visual clutter.",
        "Document key findings and limitations in your portfolio.",
      ],
    },
    {
      id: "proj-gen-3",
      title: "Predictive Scoring & Recommendation Capstone",
      description:
        "Build a complete rule-based or machine learning scoring pipeline that prioritizes leads, tasks, or outcomes transparently.",
      difficulty: "Advanced",
      technologies: isData ? ["Python", "Scikit-Learn", "Evaluation Metrics"] : ["Analytical Modeling", "Automation Tools"],
      skillsGained: ["Model Validation", "Trade-Off Analysis", "System Design"],
      estimatedTime: "3 weeks",
      implementationSteps: [
        "Establish a simple baseline rule before introducing complexity.",
        "Split records cleanly to test accuracy and edge cases.",
        "Measure false positives vs false negatives.",
        "Publish reproducible code and clear conclusions.",
      ],
    },
  ];

  const weeklyGoals: WeeklyGoalItem[] = [
    {
      id: "wg-gen-1",
      title: `Complete Module 1 in ${primaryInterest} fundamentals`,
      category: "Learning",
      completed: false,
    },
    {
      id: "wg-gen-2",
      title: "Draft problem statement and data sources for Project 1",
      category: "Project",
      completed: false,
    },
    {
      id: "wg-gen-3",
      title: "Tailor your 1-page resume headline and skills matrix",
      category: "Career Prep",
      completed: false,
    },
    {
      id: "wg-gen-4",
      title: "Practice 3 STAR behavioral interview answers out loud",
      category: "Career Prep",
      completed: false,
    },
  ];

  return {
    source: "rule-engine",
    headline: `Personalized ${primaryInterest} Roadmap for ${profile.name}`,
    advisorSummary: `Tailored for your ${profile.educationLevel} stage and ${profile.preferredLearningStyle} preference, this plan sequences foundational skills, practical portfolio proof, and career readiness milestones.`,
    recommendations,
    selectedCareerId: recommendations[0].id,
    roadmap,
    projects,
    weeklyGoals,
    generatedAt: new Date().toISOString(),
  };
}

export function generateContextualCareerPlan(profile: StudentProfile): GeneratedCareerPlan {
  const track = detectStudentTrack(profile);
  if (track === "class10-stem" || track === "class10-commerce") {
    return buildClass10StemPlan(profile);
  }
  if (track === "tech-web") {
    return buildTechWebPlan(profile);
  }
  if (track === "finance") {
    return buildFinancePlan(profile);
  }
  return buildDataOrGeneralPlan(profile, track);
}

export function generateFallbackProject(
  profile: StudentProfile,
  careerTitle: string,
  difficulty: DifficultyLevel = "Intermediate"
): ProjectRecommendation {
  const track = detectStudentTrack(profile);
  if (track === "finance") {
    return {
      id: `proj-custom-${Date.now()}`,
      title: `${careerTitle}: Peer Ratio & Working Capital Benchmark`,
      description: `Compare liquidity, profitability, and cash conversion cycle across 3 real companies in one sector for ${profile.name}.`,
      difficulty,
      technologies: ["MS Excel", "Financial Ratios", "Public Annual Filings"],
      skillsGained: ["Benchmarking", "Cash Conversion Analysis", "Executive Memo Writing"],
      estimatedTime: "2 weeks",
      implementationSteps: [
        "Pick 3 competing public companies from the same industry.",
        "Extract Revenue, EBITDA, Inventory, Receivables, and Payables.",
        "Calculate DSO, DIO, DPO, and Cash Conversion Cycle.",
        "Write a concise comparison highlighting which company manages cash best.",
      ],
    };
  }
  if (track.startsWith("class10")) {
    return {
      id: `proj-custom-${Date.now()}`,
      title: "Interactive Study & Career Stream Comparison Matrix",
      description: `Build a scored decision calculator comparing Science (PCM), Science (PCB), and Commerce streams based on subject interest and career flexibility.`,
      difficulty,
      technologies: ["Spreadsheets / Python", "Weighted Scoring"],
      skillsGained: ["Analytical Thinking", "Structured Decision-Making", "Quantitative Weighting"],
      estimatedTime: "1 week",
      implementationSteps: [
        "List 5 personal criteria (Math enjoyment, coding interest, exam goals, etc.).",
        "Score each academic stream from 1–10 against your criteria.",
        "Visualize total scores and document your final stream rationale.",
      ],
    };
  }
  return {
    id: `proj-custom-${Date.now()}`,
    title: `${careerTitle}: Issue & Feedback Triage Dashboard`,
    description: `Build a clean, searchable web tool that filters, prioritizes, and exports structured tasks or user feedback with full keyboard support.`,
    difficulty,
    technologies: ["React", "TypeScript", "Tailwind CSS", "LocalStorage"],
    skillsGained: ["Component State", "Filtering & Sorting", "Accessible Forms"],
    estimatedTime: "2 weeks",
    implementationSteps: [
      "Define clean TypeScript types for entries, priority levels, and status.",
      "Build search + segmented status filters with instant updates.",
      "Add form validation and CSV export functionality.",
      "Deploy and link the live demo in your portfolio.",
    ],
  };
}

export function generateRuleBasedChatResponse(
  question: string,
  profile: StudentProfile,
  plan: GeneratedCareerPlan,
  completedModulesCount: number
): string {
  const q = question.toLowerCase();
  const activeCareer =
    plan.recommendations.find((r) => r.id === plan.selectedCareerId) || plan.recommendations[0];
  const nextModule = plan.roadmap[Math.min(completedModulesCount, plan.roadmap.length - 1)];
  const topProject = plan.projects[0];

  if (q.includes("which career") || q.includes("best for me") || q.includes("stream")) {
    return `Based on your profile (${profile.currentQualification}, interests in ${profile.interests.slice(0, 3).join(", ")}), your strongest fit is **${activeCareer.title}** (${activeCareer.fitScore}% match).

Why it fits: ${activeCareer.whyItMatches}

Top alternatives to compare in Career Discovery:
${plan.recommendations
  .slice(1, 3)
  .map((r) => `- **${r.title}** (${r.fitScore}% match): ${r.summary}`)
  .join("\n")}

Immediate next step: ${activeCareer.nextMilestone}.`;
  }

  if (q.includes("skill") || q.includes("learn") || q.includes("roadmap")) {
    return `For **${activeCareer.title}**, focus on your skills in strict sequence rather than jumping around.

You already bring: ${profile.existingSkills.join(", ") || "your academic foundation"}.
Core skills to build next:
1. **Beginner**: ${plan.roadmap
      .filter((m) => m.level === "Beginner")
      .flatMap((m) => m.skillsToLearn)
      .slice(0, 4)
      .join(", ")}
2. **Intermediate**: ${plan.roadmap
      .filter((m) => m.level === "Intermediate")
      .flatMap((m) => m.skillsToLearn)
      .slice(0, 4)
      .join(", ")}
3. **Advanced**: ${plan.roadmap
      .filter((m) => m.level === "Advanced")
      .flatMap((m) => m.skillsToLearn)
      .slice(0, 4)
      .join(", ")}

Right now, start with **${nextModule.title}** (${nextModule.estimatedDuration}): ${nextModule.weeklyGoal}.`;
  }

  if (q.includes("project") || q.includes("build") || q.includes("portfolio")) {
    return `Given your ${profile.preferredLearningStyle} preference and goal (${activeCareer.title}), build these practical projects in order:

${plan.projects
  .map(
    (p, idx) =>
      `${idx + 1}. **${p.title}** (${p.difficulty} · ${p.estimatedTime})\n   Uses: ${p.technologies.join(", ")}\n   First step: ${p.implementationSteps[0]}`
  )
  .join("\n\n")}

Start with **${topProject.title}**—completing it gives you concrete proof for resumes and interviews.`;
  }

  if (q.includes("job") || q.includes("internship") || q.includes("it job") || q.includes("first")) {
    return `Here is a practical 4-step plan to land your first role or internship as a **${profile.currentQualification}** student targeting **${activeCareer.title}**:

1. **Master core fundamentals first**: Complete your Beginner + Intermediate roadmap modules (${completedModulesCount}/${plan.roadmap.length} done so far).
2. **Ship 2 visible projects**: Finish **${topProject.title}** and document what problem it solves.
3. **Use targeted portals**: Check the Opportunities tab for verified portals (Internshala, AICTE, Unstop, LinkedIn) and apply to 5 well-matched roles per week instead of 50 random ones.
4. **Prepare 15-minute explanations**: Be ready to walk through your project choices and core technical concepts clearly.`;
  }

  if (q.includes("interview")) {
    return `To prepare effectively for **${activeCareer.title}** interviews:

1. **Technical Foundations**: Be ready to explain ${activeCareer.technicalSkills.slice(0, 3).join(", ")} clearly without memorizing textbook definitions.
2. **Project Walkthroughs**: Prepare a 90-second breakdown of **${topProject.title}** (Problem → Tools used → Challenge solved → Result).
3. **HR & Behavioral (STAR Method)**: Prepare 3 short stories covering teamwork, debugging/problem-solving, and learning something quickly.

Open the **Resume & Interview Prep** tab in your workspace to practice track-specific technical and HR questions.`;
  }

  if (q.includes("resume") || q.includes("cv")) {
    return `For a **${profile.currentQualification}** profile targeting **${activeCareer.title}**, make these 4 high-impact resume improvements:

1. **Tailored 2-line headline**: Mention "${activeCareer.title}" and your top 2 skills (${activeCareer.technicalSkills.slice(0, 2).join(" & ")}).
2. **Action + Outcome project bullets**: Instead of "Made a project", write "Built ${topProject.title} using ${topProject.technologies.slice(0, 2).join(" & ")} to demonstrate ${topProject.skillsGained[0]}".
3. **Clean skills grouping**: Highlight ${profile.existingSkills.slice(0, 2).join(", ")} alongside skills you are completing in your roadmap.
4. **1-page single-column PDF**: Keep formatting clean and ATS-friendly—check off all 6 items in the **Resume & Interview Prep** checklist.`;
  }

  return `Hello ${profile.name}! Based on your saved profile (**${profile.currentQualification}** · Target: **${activeCareer.title}**), you currently have **${completedModulesCount} of ${plan.roadmap.length}** roadmap modules completed.

Your highest-priority focus right now:
- **Next Module**: ${nextModule.title} (${nextModule.weeklyGoal})
- **Recommended Project**: ${topProject.title} (${topProject.difficulty})
- **Target Roles**: ${activeCareer.careerOpportunities.join(", ")}

Ask me about your best career match, what skills to learn next, project ideas, resume polish, or interview prep!`;
}

export function createWelcomeChatMessage(profile: StudentProfile, plan: GeneratedCareerPlan): ChatMessage {
  const activeCareer =
    plan.recommendations.find((r) => r.id === plan.selectedCareerId) || plan.recommendations[0];
  return {
    id: `msg-welcome-${profile.id}`,
    role: "assistant",
    content: `Hi ${profile.name}! I have your saved profile loaded (**${profile.currentQualification}** · Interests: ${profile.interests.slice(0, 3).join(", ")}). Your top recommended path is **${activeCareer.title}**. Ask me anything about choosing skills, building projects, improving your resume, or preparing for interviews.`,
    timestamp: new Date().toISOString(),
  };
}
