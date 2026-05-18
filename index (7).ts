import { BookOpen, Crosshair, Target, Shield, Award, Activity, Calendar, ExternalLink, ChevronRight } from "lucide-react";

export interface EntryRoute {
  id: string;
  name: string;
  whoCanApply: string;
  qualification: string;
  age: string;
  examPattern: string;
  selectionProcess: string;
  academy: string;
  growth: string;
}

export const entryRoutes: EntryRoute[] = [
  {
    id: "nda",
    name: "NDA (National Defence Academy)",
    whoCanApply: "Unmarried Male/Female candidates",
    qualification: "12th Class pass of the 10+2 pattern of School Education.",
    age: "16.5 to 19.5 years",
    examPattern: "Maths (300 marks) & GAT (600 marks).",
    selectionProcess: "Written Exam by UPSC → SSB Interview → Medicals.",
    academy: "NDA, Khadakwasla",
    growth: "Lieutenant to General."
  },
  {
    id: "cds",
    name: "CDS (Combined Defence Services)",
    whoCanApply: "Unmarried Graduates (Male/Female)",
    qualification: "Degree of a recognized University or equivalent.",
    age: "19 to 25 years (Varies by academy)",
    examPattern: "English (100), GK (100), Elementary Maths (100 for IMA/AFA/INA, NA for OTA).",
    selectionProcess: "Written Exam by UPSC → SSB Interview → Medicals.",
    academy: "IMA Dehradun, OTA Chennai, AFA Dundigal, INA Ezhimala",
    growth: "Lieutenant to General."
  },
  {
    id: "afcat",
    name: "AFCAT (Air Force Common Admission Test)",
    whoCanApply: "Graduates (Male/Female)",
    qualification: "Graduation with min 60% marks and Maths/Physics at 10+2 level.",
    age: "20 to 24 years (Flying), 20 to 26 years (Ground Duty)",
    examPattern: "General Awareness, Verbal Ability, Numerical Ability, Reasoning.",
    selectionProcess: "AFCAT Written → AFSB Interview → Medicals.",
    academy: "Air Force Academy, Dundigal",
    growth: "Flying Officer to Air Chief Marshal."
  },
  {
    id: "agniveer",
    name: "Agniveer (General Duty)",
    whoCanApply: "Male/Female Candidates",
    qualification: "Class 10th/Matric pass with 45% marks in aggregate.",
    age: "17.5 to 21 years",
    examPattern: "Common Entrance Exam (CEE).",
    selectionProcess: "Online CEE → Physical Fitness Test → Medicals.",
    academy: "Respective Regimental Centres",
    growth: "4-year tenure. Up to 25% retained in regular cadre."
  },
  {
    id: "tes",
    name: "TES (Technical Entry Scheme)",
    whoCanApply: "Unmarried Male Candidates",
    qualification: "10+2 with Physics, Chemistry, Maths (min 60% aggregate) + JEE Mains.",
    age: "16.5 to 19.5 years",
    examPattern: "No written exam. Direct SSB call based on JEE Mains rank.",
    selectionProcess: "Shortlisting → SSB Interview → Medicals.",
    academy: "OTA Gaya / CME Pune / MCTE Mhow",
    growth: "Lieutenant to General (Technical Arms)."
  },
  {
    id: "ssc-tech",
    name: "SSC Tech (Short Service Commission Technical)",
    whoCanApply: "Engineering Graduates (Male/Female)",
    qualification: "Engineering Degree in notified disciplines.",
    age: "20 to 27 years",
    examPattern: "No written exam. Direct SSB call.",
    selectionProcess: "Shortlisting → SSB Interview → Medicals.",
    academy: "OTA Chennai",
    growth: "Lieutenant to Major General (14 years max service, option for permanent)."
  },
  {
    id: "ncc",
    name: "NCC Special Entry",
    whoCanApply: "NCC 'C' Certificate Holders (Male/Female)",
    qualification: "Degree with min 50% marks. NCC 'C' Certificate with 'A' or 'B' grade.",
    age: "19 to 25 years",
    examPattern: "No written exam. Direct SSB call.",
    selectionProcess: "Shortlisting → SSB Interview → Medicals.",
    academy: "OTA Chennai",
    growth: "Lieutenant to Major General."
  },
  {
    id: "jag",
    name: "JAG Entry (Judge Advocate General)",
    whoCanApply: "Law Graduates (Male/Female)",
    qualification: "LLB Degree with min 55% marks. Eligible for registration with Bar Council.",
    age: "21 to 27 years",
    examPattern: "No written exam. Direct SSB call.",
    selectionProcess: "Shortlisting → SSB Interview → Medicals.",
    academy: "OTA Chennai",
    growth: "Lieutenant to Major General (Legal Branch)."
  }
];

export const olqs = [
  "Effective Intelligence", "Reasoning Ability", "Organising Ability", "Power of Expression",
  "Social Adaptability", "Cooperation", "Sense of Responsibility",
  "Initiative", "Self Confidence", "Speed of Decision", "Ability to Influence", "Liveliness",
  "Determination", "Courage", "Stamina"
];

export const ssbStages = [
  { name: "Screening Test", desc: "Officer Intelligence Rating (OIR) Test and Picture Perception & Description Test (PP&DT)." },
  { name: "Psychological Tests", desc: "Thematic Apperception Test (TAT), Word Association Test (WAT), Situation Reaction Test (SRT), Self Description Test (SD)." },
  { name: "Group Testing Officer Tasks", desc: "Group Discussion, Group Planning Exercise, Progressive Group Task, Half Group Task, Individual Obstacles, Command Task." },
  { name: "Personal Interview", desc: "One-on-one interview assessing your PIQ (Personal Information Questionnaire) and overall personality." },
  { name: "Conference Round", desc: "Final board assessment where all assessors evaluate your performance collectively." }
];

export const processTimelineSteps = [
  "Choose Entry Route",
  "Check Eligibility",
  "Apply Online",
  "Written Examination",
  "Result Shortlisting",
  "SSB Interview",
  "Medical Examination",
  "Final Merit List",
  "Training Academy Joining",
  "Commissioning / Service Start"
];

export const roadmapMonths = [
  {
    month: "Month 1: Foundation",
    items: [
      "Understand the syllabus and exam pattern thoroughly.",
      "Gather recommended study materials and books.",
      "Start a basic physical fitness routine (running + bodyweight).",
      "Begin reading daily newspapers (The Hindu/Indian Express)."
    ]
  },
  {
    month: "Month 2: Core Preparation",
    items: [
      "Deep dive into Mathematics and General Studies concepts.",
      "Make concise, handwritten notes for quick revision.",
      "Increase running stamina to 3-5 km continuously.",
      "Start practicing English grammar and vocabulary daily."
    ]
  },
  {
    month: "Month 3: Practice Phase",
    items: [
      "Solve topic-wise questions and exercises.",
      "Revise Month 1 & 2 notes systematically.",
      "Incorporate pushups, pullups, and core exercises.",
      "Practice OIR (Officer Intelligence Rating) test questions."
    ]
  },
  {
    month: "Month 4: Mock Test Phase",
    items: [
      "Take full-length mock tests under timed conditions.",
      "Analyze mistakes and re-study weak areas.",
      "Solve previous 5-10 years' question papers.",
      "Improve speed and accuracy in Mathematics."
    ]
  },
  {
    month: "Month 5: SSB Preparation",
    items: [
      "Practice TAT (story writing) and WAT (word association).",
      "Participate in group discussions to improve expression.",
      "Prepare your PIQ (Personal Information Questionnaire) thoroughly.",
      "Refine your self-introduction and personal interview answers."
    ]
  },
  {
    month: "Month 6: Final Revision + Fitness",
    items: [
      "Focus solely on revision and current affairs.",
      "Ensure peak physical fitness (1.6km under 6 mins).",
      "Get a preliminary medical checkup to avoid surprises.",
      "Maintain a calm, confident, and positive mindset."
    ]
  }
];

export const officialLinks = [
  { name: "UPSC Official Portal", url: "https://upsc.gov.in/", desc: "For NDA and CDS Examinations" },
  { name: "AFCAT Portal", url: "https://afcat.cdac.in/", desc: "For Air Force Entry" },
  { name: "Join Indian Army", url: "https://joinindianarmy.nic.in/", desc: "For TES, SSC Tech, Agniveer & Others" },
  { name: "Join Indian Navy", url: "https://www.joinindiannavy.gov.in/", desc: "For Naval Entries" }
];
