import type {
  InterviewQuestion,
  OpportunityItem,
  ResumeChecklistItem,
  StudentProfile,
} from "../types/career";

export const DEMO_PROFILES: StudentProfile[] = [
  {
    id: "demo-class10",
    name: "Aarav Sharma",
    educationLevel: "Class 10",
    currentQualification: "Class 10 Board Student",
    academicStream: "Undecided (Post-Class 10 Stream Selection)",
    interests: ["Mathematics", "Physics", "Science", "Problem Solving", "Technology"],
    existingSkills: ["Algebra & Geometry", "Logical Reasoning", "Basic Python"],
    careerGoals:
      "Select the right stream after Class 10 and build a strong foundation for engineering or quantitative science.",
    preferredLearningStyle: "Visual & Interactive",
    updatedAt: "2026-12-01T10:00:00.000Z",
  },
  {
    id: "demo-btech-cs",
    name: "Priya Nair",
    educationLevel: "Undergraduate (B.Tech / B.E.)",
    currentQualification: "B.Tech Computer Science (2nd Year)",
    academicStream: "Computer Science & Engineering",
    interests: ["Web Development", "UI Design", "APIs", "Software Engineering"],
    existingSkills: ["C++ Basics", "Programming Fundamentals", "HTML Basics"],
    careerGoals:
      "Master modern web development from scratch, build portfolio projects, and secure a frontend or full-stack internship.",
    preferredLearningStyle: "Project-Based & Hands-On",
    updatedAt: "2026-12-01T10:00:00.000Z",
  },
  {
    id: "demo-bcom-finance",
    name: "Rohan Verma",
    educationLevel: "Undergraduate (B.Com / BBA / B.A. / B.Sc.)",
    currentQualification: "B.Com Graduate (Accounting & Finance)",
    academicStream: "Commerce & Finance",
    interests: ["Finance", "Accounting", "Corporate Banking", "Financial Modeling", "Valuation"],
    existingSkills: ["Financial Accounting", "MS Excel Basics", "Tally Fundamentals"],
    careerGoals:
      "Transition into corporate finance, financial analysis, or banking operations with job-ready modeling skills.",
    preferredLearningStyle: "Structured Reading & Case Studies",
    updatedAt: "2026-12-01T10:00:00.000Z",
  },
];

export const OPPORTUNITIES_CATALOG: OpportunityItem[] = [
  {
    id: "opp-internshala-web",
    title: "Frontend & Full-Stack Internships Directory",
    organization: "Internshala",
    category: "Internship",
    tracks: ["tech", "general"],
    location: "Remote / Pan-India",
    deadlineOrTiming: "Rolling Applications",
    description:
      "Browse live verified student internships in HTML/CSS, React, JavaScript, and UI engineering with stipend filters.",
    eligibility: "College students & recent graduates (B.Tech / BCA / B.Sc)",
    url: "https://internshala.com/internships/web-development-internship/",
    urlLabel: "Browse Live Internships",
    listingType: "Verified Platform Portal",
  },
  {
    id: "opp-aicte-portal",
    title: "National Student Internship Portal",
    organization: "AICTE India",
    category: "Internship",
    tracks: ["tech", "finance", "general"],
    location: "Hybrid / Government & PSU Tracks",
    deadlineOrTiming: "Open Year-Round",
    description:
      "Official government portal connecting undergraduate students to verified technical, business, and public-sector internships.",
    eligibility: "Enrolled undergraduate and diploma students",
    url: "https://internship.aicte-india.org/",
    urlLabel: "Visit AICTE Portal",
    listingType: "Verified Platform Portal",
  },
  {
    id: "opp-devpost-hackathons",
    title: "Global Student & Web Dev Hackathons",
    organization: "Devpost",
    category: "Hackathon",
    tracks: ["tech", "class10"],
    location: "Online & Global",
    deadlineOrTiming: "Weekly Cohorts",
    description:
      "Active online hackathons ideal for building portfolio projects, winning prizes, and collaborating with peer developers.",
    eligibility: "High school (13+) and university students",
    url: "https://devpost.com/hackathons",
    urlLabel: "Explore Active Hackathons",
    listingType: "Verified Platform Portal",
  },
  {
    id: "opp-mlh-season",
    title: "Major League Hacking (MLH) Student Season",
    organization: "Major League Hacking",
    category: "Hackathon",
    tracks: ["tech", "class10"],
    location: "Online & Campus Events",
    deadlineOrTiming: "Seasonal Schedule",
    description:
      "Beginner-friendly weekend hackathons with workshops, mentorship, and sponsor challenges across web, AI, and hardware.",
    eligibility: "High school & university students",
    url: "https://mlh.io/seasons/2026/events",
    urlLabel: "View Event Calendar",
    listingType: "Verified Platform Portal",
  },
  {
    id: "opp-nsp-scholarships",
    title: "National Scholarship Portal (Pre & Post Matric)",
    organization: "Government of India",
    category: "Scholarship",
    tracks: ["class10", "tech", "finance", "general"],
    location: "National",
    deadlineOrTiming: "Annual Academic Cycle",
    description:
      "Central portal for merit-cum-means scholarships covering Class 10-12 students, engineering undergraduates, and commerce degrees.",
    eligibility: "Class 10, Class 11-12, and Undergraduate students meeting merit criteria",
    url: "https://scholarships.gov.in/",
    urlLabel: "Check Scholarship Schemes",
    listingType: "Verified Platform Portal",
  },
  {
    id: "opp-unstop-finance",
    title: "Finance & Corporate Case Competitions",
    organization: "Unstop",
    category: "Career Event",
    tracks: ["finance", "general"],
    location: "Online & Campus Finals",
    deadlineOrTiming: "Monthly Challenges",
    description:
      "Corporate case study challenges, equity research competitions, and pre-placement interview tracks hosted by banks and consulting firms.",
    eligibility: "B.Com, BBA, MBA, and finance-interested students",
    url: "https://unstop.com/competitions",
    urlLabel: "Browse Case Competitions",
    listingType: "Verified Platform Portal",
  },
  {
    id: "opp-github-pack",
    title: "GitHub Student Developer Pack",
    organization: "GitHub Education",
    category: "Scholarship",
    tracks: ["tech", "class10"],
    location: "Global (Digital)",
    deadlineOrTiming: "Always Open",
    description:
      "Free developer tools, cloud credits, domain names, and learning platform access for verified students aged 13+.",
    eligibility: "Students with valid school/college ID or academic email",
    url: "https://education.github.com/pack",
    urlLabel: "Claim Student Benefits",
    listingType: "Verified Platform Portal",
  },
  {
    id: "opp-linkedin-fresher-fin",
    title: "Entry-Level Financial Analyst & Accounting Roles",
    organization: "LinkedIn Jobs Search",
    category: "Entry-Level Job",
    tracks: ["finance"],
    location: "Major Financial Hubs & Hybrid",
    deadlineOrTiming: "Updated Daily",
    description:
      "Direct filtered search for entry-level Financial Analyst, Audit Associate, and Junior Accountant positions for B.Com graduates.",
    eligibility: "B.Com / Finance graduates (0-2 years experience)",
    url: "https://www.linkedin.com/jobs/search/?keywords=Junior%20Financial%20Analyst",
    urlLabel: "Search Live Openings",
    listingType: "Verified Platform Portal",
  },
  {
    id: "opp-sample-react-intern",
    title: "Junior React Web Developer Intern (Sample Role)",
    organization: "FinLedger Labs (Sample Listing)",
    category: "Internship",
    tracks: ["tech"],
    location: "Bengaluru / Remote",
    deadlineOrTiming: "Sample Cycle: 12 Weeks",
    description:
      "Example internship template showing typical expectations: build responsive dashboard components in React + TypeScript and integrate REST APIs.",
    eligibility: "B.Tech CS/IT students with 2+ portfolio projects",
    url: "https://internshala.com/internships/front-end-development-internship/",
    urlLabel: "Find Similar Live Roles",
    listingType: "Sample Listing (Demo)",
  },
  {
    id: "opp-sample-finance-analyst",
    title: "Graduate Corporate Finance Trainee (Sample Role)",
    organization: "Apex Capital Advisory (Sample Listing)",
    category: "Entry-Level Job",
    tracks: ["finance"],
    location: "Mumbai / Hybrid",
    deadlineOrTiming: "Sample Cohort: 6 Months",
    description:
      "Example entry-level graduate role focusing on 3-statement financial modeling, variance reporting, and monthly MIS reconciliation.",
    eligibility: "B.Com graduates proficient in Excel & accounting principles",
    url: "https://www.naukri.com/financial-analyst-fresher-jobs",
    urlLabel: "Find Similar Live Roles",
    listingType: "Sample Listing (Demo)",
  },
  {
    id: "opp-sample-stem-camp",
    title: "Young Quantitative Innovators Olympiad Prep (Sample Event)",
    organization: "National STEM Forum (Sample Listing)",
    category: "Career Event",
    tracks: ["class10"],
    location: "Online Weekend Workshop",
    deadlineOrTiming: "Sample Schedule: Monthly",
    description:
      "Example high-school enrichment event covering applied algebra, physics simulations, and early career exploration for Class 10 students.",
    eligibility: "Class 9–11 students exploring Science & Math streams",
    url: "https://www.khanacademy.org/math",
    urlLabel: "Practice Olympiad Foundations",
    listingType: "Sample Listing (Demo)",
  },
];

export const RESUME_CHECKLIST: ResumeChecklistItem[] = [
  {
    id: "rc-1",
    section: "Header & Clarity",
    label: "Clean 1-page layout with name, email, phone, and clickable portfolio/LinkedIn URL",
    tip: "Avoid decorative progress bars, photos, or two-column layouts that confuse Applicant Tracking Systems (ATS).",
  },
  {
    id: "rc-2",
    section: "Profile Summary",
    label: "2-line tailored headline matching your target role or academic focus",
    tip: "Example: 'B.Tech CS student specializing in React & TypeScript' or 'B.Com graduate trained in Excel financial modeling.'",
  },
  {
    id: "rc-3",
    section: "Education & Coursework",
    label: "Degree/Class, institution, graduation year, and 3-4 relevant core subjects",
    tip: "For Class 10/12 or freshers with limited work experience, place Education near the top.",
  },
  {
    id: "rc-4",
    section: "Skills Matrix",
    label: "Skills grouped clearly by category (Technical, Tools, Analytical) without vague fluff",
    tip: "Only list skills you can comfortably explain or demonstrate in a 10-minute interview.",
  },
  {
    id: "rc-5",
    section: "Impact-Driven Projects",
    label: "At least 2 practical projects with action verbs + measurable results",
    tip: "Use the formula: Built [what] using [tools] to achieve [measurable outcome or capability].",
  },
  {
    id: "rc-6",
    section: "Proofreading & Export",
    label: "Zero typos, consistent date formatting, exported as a clean selectable PDF",
    tip: "Read your resume aloud once before exporting to catch awkward phrasing.",
  },
];

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  {
    id: "iq-tech-1",
    type: "Technical",
    track: "tech",
    question: "How does React manage component re-renders, and when should you use useMemo or useEffect?",
    keyPoints: [
      "State or prop changes trigger re-rendering of a component and its children.",
      "useEffect synchronizes with external systems (APIs, event listeners), not derived state.",
      "useMemo caches expensive computations; compute simple derived values inline during render.",
    ],
    sampleAnswer:
      "React re-renders a component whenever its local state, props, or subscribed context changes. For derived values like filtering a list, I calculate them directly during render rather than storing redundant state in useEffect. I reserve useEffect for external synchronization such as fetching API data, and useMemo only when profiling shows a genuinely expensive calculation.",
  },
  {
    id: "iq-tech-2",
    type: "Technical",
    track: "tech",
    question: "Explain the difference between semantic HTML, CSS Flexbox, and CSS Grid.",
    keyPoints: [
      "Semantic tags (<main>, <nav>, <article>) improve accessibility and screen reader navigation.",
      "Flexbox handles one-dimensional row or column alignment.",
      "CSS Grid handles two-dimensional layouts across both rows and columns simultaneously.",
    ],
    sampleAnswer:
      "Semantic HTML uses meaningful tags like header, nav, and section so assistive technologies understand page structure. For layout, I use Flexbox for 1D alignment such as navigation bars or button rows, and CSS Grid for 2D page structures like dashboards and multi-column card grids.",
  },
  {
    id: "iq-finance-1",
    type: "Technical",
    track: "finance",
    question: "Walk me through how the three financial statements connect to one another.",
    keyPoints: [
      "Net Income from the Income Statement flows into Retained Earnings on the Balance Sheet.",
      "Net Income is the starting line of the Cash Flow Statement under Operating Activities.",
      "Ending Cash on the Cash Flow Statement becomes Cash on the Balance Sheet.",
    ],
    sampleAnswer:
      "Net income at the bottom of the Income Statement flows into two places: it increases Retained Earnings on the Balance Sheet and serves as the starting line of Operating Cash Flow. Non-cash expenses like depreciation are added back, working capital changes are adjusted, and the ending cash balance reconciles directly to the Cash line on the Balance Sheet.",
  },
  {
    id: "iq-finance-2",
    type: "Technical",
    track: "finance",
    question: "What is Working Capital, and why can a profitable company still run out of cash?",
    keyPoints: [
      "Working Capital = Current Assets minus Current Liabilities.",
      "Profit is accrual-based; cash depends on collection speed (receivables) and inventory turnover.",
      "Rapid growth can tie up cash in unpaid customer invoices or stock.",
    ],
    sampleAnswer:
      "Working capital is current assets minus current liabilities and measures short-term liquidity. A profitable company can face a cash crunch if revenue is booked on credit while customers pay slowly, or if too much cash is locked in unsold inventory while supplier bills come due immediately.",
  },
  {
    id: "iq-class10-1",
    type: "Technical",
    track: "class10",
    question: "How do you decide between Science (PCM/PCB) and Commerce after Class 10?",
    keyPoints: [
      "Evaluate sustained interest in quantitative math, experimental science, or business economics.",
      "Consider long-term degree eligibility (PCM keeps engineering, data science, and commerce options open).",
      "Match subjects to daily study habits rather than peer pressure.",
    ],
    sampleAnswer:
      "I evaluate both my subject aptitude and long-term flexibility. Since I enjoy algebra, physics reasoning, and analytical problem-solving, Science with Mathematics keeps engineering, computer science, and quantitative finance open while building rigorous analytical habits.",
  },
  {
    id: "iq-hr-1",
    type: "HR & Behavioral",
    track: "general",
    question: "Tell me about yourself and why you are interested in this field.",
    keyPoints: [
      "Present-Past-Future structure (60-90 seconds).",
      "Connect your current education and one concrete project/skill to the role.",
      "End with clear enthusiasm for what you want to contribute next.",
    ],
    sampleAnswer:
      "I am currently pursuing my studies in my core track while building hands-on projects outside the syllabus. Recently, I completed a structured roadmap project that taught me how to turn concepts into measurable results. I am excited to bring that same curiosity, reliability, and structured execution to an entry-level team.",
  },
  {
    id: "iq-hr-2",
    type: "HR & Behavioral",
    track: "general",
    question: "Describe a difficult concept or project obstacle you solved on your own.",
    keyPoints: [
      "Use the STAR method: Situation, Task, Action, Result.",
      "Show how you broke down the problem systematically instead of guessing.",
      "Mention what you learned and would repeat next time.",
    ],
    sampleAnswer:
      "While working on my recent project, I got stuck debugging an edge case that broke my output layout. Instead of rewriting everything blindly, I isolated the inputs step by step, checked official documentation, and verified each fix with small test cases. That systematic approach cut my debugging time in half and made my final deliverable reliable.",
  },
];
