import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = decodeURIComponent(new URL("..", import.meta.url).pathname).replace(/^\/([A-Z]:)/, "$1");
const dataDir = join(root, "data");
const imageDir = join(root, "assets", "images", "generated");

mkdirSync(dataDir, { recursive: true });
mkdirSync(imageDir, { recursive: true });

const visualNames = [
  "welcome", "rights", "branches", "court", "civil", "criminal", "police", "skills", "lawyer",
  "filing", "evidence", "traffic", "appeal", "jury", "ethics", "money", "mayor", "council"
];

for (const name of visualNames) {
  writeFileSync(join(imageDir, `${name}.svg`), makeVisual(name));
}

const modulesSpec = [
  {
    id: "welcome-to-larp-law",
    category: "Learn",
    title: "Module 1: Welcome to LARP Law",
    level: "Beginner",
    visual: "welcome",
    lessons: [
      ["what-is-larp-law", "What Is LARP Law?", "learn what the law system does in Los Angeles Roleplay", ["LARP Law", "Roleplay", "Case"]],
      ["server-law-vs-real-law", "Server Law vs Real Law", "keep roleplay simple without pretending it is real legal advice", ["Real law", "Server law", "Legal advice"]],
      ["who-uses-law", "Who Uses Law in RP?", "see how lawyers, judges, police, and officials use the same rules", ["Lawyer", "Judge", "Official"]],
      ["fair-scenes", "How Law Makes Scenes Fair", "use rules to stop arguments and build better scenes", ["Fairness", "Evidence", "Decision"]],
      ["your-first-case", "Your First Case Path", "follow a simple problem from scene to court", ["Complaint", "Hearing", "Order"]],
      ["basic-court-manners", "Basic Court Manners", "speak clearly and respect the court", ["Objection", "Your Honor", "Record"]],
      ["simple-english-law", "Simple English Legal Talk", "replace confusing legal words with clear lines", ["Plain English", "Claim", "Defense"]],
      ["academy-roadmap", "How to Use This Academy", "pick lessons, pass quizzes, and earn the certificate", ["Progress", "Badge", "Certificate"]]
    ]
  },
  {
    id: "constitutional-basics",
    category: "Learn",
    title: "Module 2: Constitutional Basics",
    level: "Beginner",
    visual: "rights",
    lessons: [
      ["charter-basics", "What the Charter Does", "understand the Charter as the top city rule", ["Charter", "Supreme law", "Void"]],
      ["inalienable-rights", "Life, Liberty, Property", "use basic rights in normal RP disputes", ["Liberty", "Property", "Due process"]],
      ["speech-and-press", "Speech and Press", "know when speech is protected and when safety matters", ["Speech", "Press", "Prior restraint"]],
      ["assembly-and-petition", "Assembly and Petition", "roleplay protests, reports, and public meetings", ["Assembly", "Petition", "Public meeting"]],
      ["privacy-basics", "Privacy Basics", "understand private messages, records, and government intrusion", ["Privacy", "Warrant", "Communication"]],
      ["due-process-basics", "Due Process Basics", "notice, a chance to speak, and a fair decision", ["Notice", "Hearing", "Impartial"]],
      ["equal-protection", "Equal Protection", "treat similar players the same unless there is a good reason", ["Equal protection", "Arbitrary", "Rational basis"]],
      ["search-and-seizure", "Search and Seizure", "spot unreasonable searches and weak warrants", ["Search", "Seizure", "Probable cause"]],
      ["accused-rights", "Rights of the Accused", "protect speedy trial, counsel, silence, and witnesses", ["Counsel", "Self-incrimination", "Double jeopardy"]],
      ["bail-and-punishment", "Bail, Fines, and Punishment", "keep punishments fair and playable", ["Bail", "Excessive fine", "Cruel punishment"]]
    ]
  },
  {
    id: "government-structure",
    category: "Government",
    title: "Module 3: Government Structure",
    level: "Beginner",
    visual: "branches",
    lessons: [
      ["three-branches", "The Three Branches", "separate lawmaking, enforcement, and courts", ["Legislative", "Executive", "Judicial"]],
      ["city-council", "City Council Basics", "see how nine councilmembers make ordinances", ["City Council", "Ordinance", "Quorum"]],
      ["ordinances-vs-resolutions", "Ordinance vs Resolution", "know which votes create real law", ["Ordinance", "Resolution", "Reading"]],
      ["mayor-basics", "Mayor Basics", "understand executive power, orders, and vetoes", ["Mayor", "Executive order", "Veto"]],
      ["city-attorney", "City Attorney Basics", "know prosecution, city defense, and legal advice roles", ["City Attorney", "Prosecutor", "Civil defense"]],
      ["city-clerk", "City Clerk Basics", "use records, elections, and transparency correctly", ["City Clerk", "Journal", "Public record"]],
      ["city-treasurer", "City Treasurer Basics", "understand funds, contracts, and spending limits", ["Treasurer", "Budget", "Appropriation"]],
      ["emergency-powers", "Emergency Powers", "roleplay curfews and emergency orders carefully", ["Emergency", "Curfew", "Expiration"]],
      ["elections-and-recall", "Elections and Recall", "run office RP without chaos", ["Election", "Recall", "Secret ballot"]],
      ["ethics-and-recusal", "Ethics and Recusal", "step away when a conflict hurts fairness", ["Ethics", "Conflict", "Recusal"]],
      ["blacklists", "Blacklists", "use serious bans only with process", ["Blacklist", "Hearing", "Review"]],
      ["larp-departments", "LARP Departments and MOUs", "know how LAPD, LAFD, CHP, and others fit with city law", ["Department", "MOU", "Judgment"]]
    ]
  },
  {
    id: "court-system",
    category: "Courts",
    title: "Module 4: The Court System",
    level: "Beginner",
    visual: "court",
    lessons: [
      ["superior-court", "Superior Court", "start civil and criminal cases in the trial court", ["Superior Court", "Trial", "Original jurisdiction"]],
      ["supreme-court", "Supreme Court", "appeal final decisions and ask big Charter questions", ["Supreme Court", "Appeal", "Writ"]],
      ["bench-trial", "Bench Trials", "let the judge decide when a jury is not needed", ["Bench trial", "Facts", "Ruling"]],
      ["three-person-jury", "Three-Person Juries", "run quick unanimous jury trials", ["Jury", "Unanimous", "Juror"]],
      ["judge-role", "What Judges Do", "manage hearings, evidence, and fair decisions", ["Judge", "Order", "Impartiality"]],
      ["parties-in-court", "Parties in Court", "separate plaintiff, defendant, prosecutor, and defense", ["Plaintiff", "Defendant", "Prosecutor"]],
      ["hearings-vs-trials", "Hearing vs Trial", "know when a scene is a short issue or a full case", ["Hearing", "Trial", "Motion"]],
      ["court-orders", "Court Orders", "follow orders, injunctions, warrants, and sanctions", ["Order", "Injunction", "Sanction"]],
      ["appeals-fast", "Fast Appeals", "ask review without replaying the whole case", ["Record", "Error", "Review"]],
      ["judicial-conduct", "Judicial Conduct", "handle bias, recusal, and judge discipline", ["Bias", "Recusal", "Misconduct"]]
    ]
  },
  {
    id: "civil-cases",
    category: "Courts",
    title: "Module 5: Civil Cases",
    level: "Intermediate",
    visual: "civil",
    lessons: [
      ["civil-case-basics", "Civil Case Basics", "sue for money, orders, or fixes", ["Civil case", "Damages", "Remedy"]],
      ["illegal-detention", "Illegal Detention", "challenge being held too long or without a reason", ["Detention", "Reasonable suspicion", "Release"]],
      ["excessive-force", "Excessive Force", "argue when force was too much for the scene", ["Force", "Proportional", "Injury"]],
      ["false-arrest", "False Arrest", "test if an arrest had probable cause", ["Arrest", "Probable cause", "Liability"]],
      ["negligence", "Negligence", "prove careless action caused harm", ["Duty", "Breach", "Causation"]],
      ["property-damage", "Property Damage", "claim repair money for vehicles or items", ["Property", "Repair cost", "Proof"]],
      ["business-disputes", "Business Disputes", "handle licenses, contracts, and service problems", ["License", "Contract", "Breach"]],
      ["suing-departments", "Suing LARP Departments", "sue departments as separate legal entities", ["Department", "Own funds", "Default judgment"]],
      ["damages-and-settlement", "Damages and Settlement", "ask for fair money and end cases early", ["Settlement", "Damages", "Agreement"]],
      ["civil-evidence", "Civil Evidence", "use screenshots, logs, witnesses, and clear timelines", ["Evidence", "Witness", "Timeline"]]
    ]
  },
  {
    id: "criminal-cases",
    category: "Courts",
    title: "Module 6: Criminal Cases",
    level: "Intermediate",
    visual: "criminal",
    lessons: [
      ["criminal-case-basics", "Criminal Case Basics", "understand charges, prosecution, and defense", ["Charge", "Defendant", "Burden"]],
      ["probable-cause", "Probable Cause", "decide if facts support arrest or search", ["Probable cause", "Facts", "Officer"]],
      ["arraignment-and-pleas", "Arraignment and Pleas", "start a criminal case with clear choices", ["Arraignment", "Plea", "Not guilty"]],
      ["bail-rp", "Bail in RP", "release players unless a serious safety reason exists", ["Bail", "Flight risk", "Violent felony"]],
      ["rights-during-trial", "Trial Rights", "use counsel, silence, witnesses, and public trial rights", ["Counsel", "Witness", "Public trial"]],
      ["evidence-in-criminal", "Criminal Evidence", "challenge illegal evidence and weak proof", ["Exclusion", "Bodycam", "Chain of custody"]],
      ["sentencing", "Sentencing", "keep punishments fair, short, and useful for RP", ["Sentence", "Fine", "Restitution"]],
      ["victims-rights", "Victims' Rights", "include victims with respect and safety", ["Victim", "Restitution", "Notice"]]
    ]
  },
  {
    id: "police-interactions-rights",
    category: "Police",
    title: "Module 7: Police Interactions and Rights",
    level: "Beginner",
    visual: "police",
    lessons: [
      ["traffic-stop-basics", "Traffic Stop Basics", "keep stops short, calm, and lawful", ["Traffic stop", "Reason", "Citation"]],
      ["free-to-leave", "Am I Free to Leave?", "separate casual talk from detention", ["Free to leave", "Detained", "Consensual"]],
      ["reasonable-suspicion", "Reasonable Suspicion", "explain why an officer stopped someone", ["Reasonable suspicion", "Specific facts", "Stop"]],
      ["consent-searches", "Consent Searches", "know what yes and no mean in RP", ["Consent", "Scope", "Refusal"]],
      ["warrants", "Warrants", "use court permission for searches and arrests", ["Warrant", "Particularity", "Judge"]],
      ["vehicle-searches", "Vehicle Searches", "handle cars, trunks, and evidence carefully", ["Vehicle", "Search", "Inventory"]],
      ["miranda-style-rights", "Silence and Counsel", "protect silence and lawyer requests after arrest", ["Silence", "Counsel", "Questioning"]],
      ["use-of-force", "Use of Force", "match force to danger and document it", ["Force", "Threat", "De-escalation"]],
      ["bodycams-and-reports", "Bodycams and Reports", "turn messy scenes into usable evidence", ["Bodycam", "Report", "Log"]],
      ["complaints-against-police", "Complaints Against Police", "file reports, lawsuits, or department complaints", ["Complaint", "Misconduct", "Oversight"]]
    ]
  },
  {
    id: "legal-skills-procedures",
    category: "Learn",
    title: "Module 8: Legal Skills and Procedures",
    level: "Intermediate",
    visual: "skills",
    lessons: [
      ["case-intake", "Case Intake", "ask the right questions before filing", ["Client", "Facts", "Goal"]],
      ["writing-complaints", "Writing a Complaint", "turn a story into a simple court filing", ["Complaint", "Claim", "Relief"]],
      ["writing-motions", "Writing a Motion", "ask the judge for one clear action", ["Motion", "Request", "Grounds"]],
      ["building-timeline", "Building a Timeline", "put events in order so everyone understands", ["Timeline", "Event", "Time"]],
      ["collecting-evidence", "Collecting Evidence", "save screenshots, clips, and logs cleanly", ["Screenshot", "Clip", "Authentication"]],
      ["witness-questions", "Questioning Witnesses", "ask short questions that get facts", ["Witness", "Direct", "Cross"]],
      ["objections-simple", "Simple Objections", "stop unfair questions without derailing court", ["Objection", "Relevance", "Hearsay"]],
      ["opening-statements", "Opening Statements", "tell the judge what the case is about", ["Opening", "Theory", "Roadmap"]],
      ["closing-arguments", "Closing Arguments", "connect evidence to the decision you want", ["Closing", "Argument", "Burden"]],
      ["negotiation", "Negotiation", "settle fights before they eat the whole evening", ["Negotiation", "Offer", "Compromise"]],
      ["professional-conduct", "Professional Conduct", "be firm, honest, and respectful", ["Candor", "Respect", "Discipline"]],
      ["case-checklist", "Case Checklist", "finish with a clean file and next step", ["Checklist", "Deadline", "Follow-up"]]
    ]
  },
  {
    id: "becoming-lawyer-larp",
    category: "Learn",
    title: "Module 9: Becoming a Lawyer in LARP",
    level: "Advanced",
    visual: "lawyer",
    lessons: [
      ["state-bar-basics", "State Bar Basics", "understand licensing under the Supreme Court", ["State Bar", "License", "Board"]],
      ["bar-ethics", "Lawyer Ethics", "avoid conflicts, lies, and client harm", ["Ethics", "Conflict", "Discipline"]],
      ["courtroom-confidence", "Courtroom Confidence", "sound prepared without sounding confusing", ["Confidence", "Clarity", "Respect"]],
      ["practice-areas", "Choose a Practice Area", "pick criminal defense, civil rights, business, or government work", ["Practice area", "Client", "Specialty"]],
      ["graduate-next-steps", "Graduate Next Steps", "use the certificate and keep improving RP", ["Graduate", "Portfolio", "Mentor"]]
    ]
  }
];

const visualByModule = {
  "welcome-to-larp-law": "welcome",
  "constitutional-basics": "rights",
  "government-structure": "branches",
  "court-system": "court",
  "civil-cases": "civil",
  "criminal-cases": "criminal",
  "police-interactions-rights": "police",
  "legal-skills-procedures": "skills",
  "becoming-lawyer-larp": "lawyer"
};

const sectionVisuals = ["filing", "evidence", "traffic", "appeal", "jury", "ethics", "money", "council"];

const modules = modulesSpec.map((mod, moduleIndex) => ({
  id: mod.id,
  category: mod.category,
  title: mod.title,
  level: mod.level,
  mainCourse: true,
  estimatedMinutes: mod.lessons.length * 7,
  lessons: mod.lessons.map((lesson, lessonIndex) => buildLesson(mod, moduleIndex, lesson, lessonIndex))
}));

const quizzes = modules.map((mod, i) => ({
  id: `${mod.id}-quiz`,
  title: `${mod.title.replace(/^Module \d+: /, "")} Checkpoint`,
  difficulty: mod.level,
  passingScore: 70,
  questions: mod.lessons.slice(0, 5).map((lesson, idx) => ({
    type: idx % 2 === 0 ? "mcq" : "truefalse",
    prompt: idx % 2 === 0
      ? `In LARP, why does "${lesson.title}" matter?`
      : `True or false: ${lesson.title} should be used to keep roleplay fair and clear.`,
    choices: idx % 2 === 0 ? [
      "It helps players make a fair, clear scene",
      "It makes every scene a real law school class",
      "It lets one side ignore the court"
    ] : undefined,
    answerIndex: idx % 2 === 0 ? 0 : undefined,
    answer: idx % 2 === 1 ? true : undefined,
    explain: "The academy keeps rules practical. The goal is fair, clear, fast roleplay."
  }))
}));

const tips = [
  "Ask one clear question at a time. Short questions make better court RP.",
  "Before you sue, write the timeline: stop, search, arrest, court, damages.",
  "A warrant should say what place is searched and what items are wanted.",
  "In a traffic stop, say if the player is detained or free to leave.",
  "If a judge asks for facts, give facts first and opinions second.",
  "Use simple words. Good lawyers are clear, not confusing.",
  "A settlement can be good RP. Not every case needs a full trial.",
  "When you object, name the problem and then stop talking.",
  "For department lawsuits, remember departments may pay from their own funds.",
  "A three-player jury must be unanimous under the Charter."
];

writeFileSync(join(dataDir, "modules.json"), `${JSON.stringify({ version: 2, modules }, null, 2)}\n`);
writeFileSync(join(dataDir, "quizzes.json"), `${JSON.stringify({ version: 2, quizzes }, null, 2)}\n`);
writeFileSync(join(dataDir, "tips.json"), `${JSON.stringify({ version: 2, tips }, null, 2)}\n`);

console.log(`Generated ${modules.length} modules and ${modules.reduce((n, m) => n + m.lessons.length, 0)} lessons.`);

function buildLesson(mod, moduleIndex, raw, lessonIndex) {
  const [slug, title, focus, terms] = raw;
  const lessonNumber = lessonIndex + 1;
  const visual = visualByModule[mod.id] || mod.visual;
  const sideVisual = sectionVisuals[(moduleIndex + lessonIndex) % sectionVisuals.length];
  const thirdVisual = sectionVisuals[(moduleIndex + lessonIndex + 3) % sectionVisuals.length];
  const coreTerm = terms[0] || "Rule";
  const secondTerm = terms[1] || "Process";
  const thirdTerm = terms[2] || "Court";

  return {
    id: slug,
    title: `Lesson ${lessonNumber}: ${title}`,
    heroImage: `./assets/images/generated/${visual}.svg`,
    intro: `This lesson helps you ${focus}. It is short on purpose: learn the idea, pass the quiz, then use it in roleplay.`,
    roleplayTip: makeTip(title, mod.id),
    sections: [
      {
        heading: "The simple rule",
        image: `./assets/images/generated/${visual}.svg`,
        bullets: [
          `${coreTerm} is a tool for fair roleplay, not a way to stop the scene.`,
          "Say the important facts first: who, what, when, where, and why.",
          "Keep the scene moving unless the judge or officer needs more detail."
        ]
      },
      {
        heading: "How it looks in LARP",
        image: `./assets/images/generated/${sideVisual}.svg`,
        bullets: [
          `A player can raise ${coreTerm.toLowerCase()} during a stop, filing, hearing, or trial.`,
          "Use Discord logs, Roblox clips, bodycam notes, and witness statements when available.",
          "Do not copy long real-life rules. Use the Charter idea and the server facts."
        ]
      },
      {
        heading: "What to say",
        image: `./assets/images/generated/${thirdVisual}.svg`,
        bullets: [
          `Lawyer line: "Your Honor, this matters because ${secondTerm.toLowerCase()} was not handled fairly."`,
          "Police line: \"I can explain the facts that supported my action.\"",
          "Judge line: \"I need the rule, the facts, and the request.\""
        ]
      },
      {
        heading: "Common mistake",
        image: `./assets/images/generated/${lessonIndex % 2 === 0 ? "ethics" : "evidence"}.svg`,
        bullets: [
          "Do not argue forever in voice or chat.",
          "Do not invent evidence after the scene ends.",
          `Do not treat ${thirdTerm.toLowerCase()} like a magic word. Facts still matter.`
        ]
      }
    ],
    whyThisMatters: [
      `Players can use ${title} to make scenes fair instead of personal.`,
      "Police, lawyers, and judges get a shared language for the same event.",
      "Cases finish faster when everyone knows the issue and the request."
    ],
    realVsLarp: [
      {
        real: "Real law can be slow, technical, and different by state or court.",
        larp: "LARP uses simple Charter ideas so a scene can finish in minutes, not months."
      },
      {
        real: "Real cases may require formal filings, discovery, and strict evidence rules.",
        larp: "A judge may accept simple screenshots, clips, witness statements, and short arguments."
      }
    ],
    keyTerms: terms.map(term => ({ term, simple: termDefinition(term) })),
    larpExamples: [
      {
        title: "Fast scene example",
        steps: [
          "A player explains what happened in one short timeline.",
          "The other side answers with their best facts.",
          "The judge decides the next step or asks for a mini hearing."
        ]
      },
      {
        title: "Court-ready example",
        steps: [
          "Save one screenshot or clip for each important fact.",
          "Write the rule in simple English.",
          "Ask for one clear result: money, dismissal, order, or appeal."
        ]
      }
    ],
    miniQuiz: {
      passingScore: 70,
      questions: [
        {
          prompt: `What is the main point of ${title}?`,
          choices: [
            `To help players ${focus}`,
            "To make roleplay impossible",
            "To replace real legal advice"
          ],
          answerIndex: 0,
          explain: "The lesson is practical. It helps the scene stay fair and understandable."
        },
        {
          prompt: "True or false: In LARP, facts still matter even when a player uses a legal term.",
          choices: ["True", "False"],
          answerIndex: 0,
          explain: "Correct. Legal words only help if the facts support them."
        },
        {
          prompt: "What should you usually ask the judge for?",
          choices: [
            "One clear result",
            "A long speech with no request",
            "A secret ruling nobody can see"
          ],
          answerIndex: 0,
          explain: "Clear requests make court RP faster: dismiss, award money, issue an order, or allow review."
        },
        {
          prompt: "Which evidence is usually useful in LARP?",
          choices: [
            "Screenshots, clips, logs, reports, and witnesses",
            "Only rumors",
            "Only real-life law books"
          ],
          answerIndex: 0,
          explain: "LARP cases work best with simple proof from the scene."
        }
      ]
    }
  };
}

function makeTip(title, moduleId) {
  if (moduleId.includes("police")) return `LARP Roleplay Tip: During ${title}, keep commands short and explain the reason for the stop or search.`;
  if (moduleId.includes("civil")) return `LARP Roleplay Tip: For ${title}, ask for a fair amount of in-game money and show how you calculated it.`;
  if (moduleId.includes("criminal")) return `LARP Roleplay Tip: In ${title}, separate "I think" from "I can prove."`;
  if (moduleId.includes("court")) return `LARP Roleplay Tip: For ${title}, let the judge control the order of speaking.`;
  if (moduleId.includes("government")) return `LARP Roleplay Tip: In ${title}, check which office has the power before making a promise.`;
  return `LARP Roleplay Tip: Use ${title} as a quick scene tool. Be clear, calm, and fair.`;
}

function termDefinition(term) {
  const defs = {
    "LARP Law": "The simplified law system used in Los Angeles Roleplay.",
    "Roleplay": "Acting as a character with other players.",
    "Case": "A dispute or charge that goes to court.",
    "Charter": "The main city document that sets rights, branches, and courts.",
    "Due process": "Notice, a chance to be heard, and a fair decision-maker.",
    "Search": "Looking through a person, vehicle, place, or records for evidence.",
    "Seizure": "Taking property or stopping a person by government action.",
    "Probable cause": "Enough facts to reasonably believe a crime or evidence exists.",
    "City Council": "The legislative branch that makes ordinances.",
    "Mayor": "The executive leader who makes sure laws are carried out.",
    "City Attorney": "The chief legal officer who prosecutes and represents the city.",
    "Superior Court": "The trial court where most cases start.",
    "Supreme Court": "The court that reviews final trial decisions and major Charter issues.",
    "Bench trial": "A trial where the judge decides without a jury.",
    "Jury": "Players chosen to decide facts in a trial.",
    "Civil case": "A case about money, rights, orders, or harm, not criminal punishment.",
    "Criminal case": "A case where the government says a person committed a crime.",
    "Warrant": "Court permission for a search, seizure, or arrest.",
    "Consent": "Permission. A person can often say no to consent.",
    "State Bar": "The body under the Supreme Court that handles attorney licensing and discipline."
  };
  return defs[term] || `${term} is a key roleplay law term. Use it with clear facts and a clear request.`;
}

function makeVisual(name) {
  const title = titleCase(name);
  const accent = {
    welcome: "#00D4FF",
    rights: "#22c55e",
    branches: "#38bdf8",
    court: "#f59e0b",
    civil: "#14b8a6",
    criminal: "#ef4444",
    police: "#60a5fa",
    skills: "#a78bfa",
    lawyer: "#f472b6"
  }[name] || "#00D4FF";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 520" role="img" aria-label="${title} diagram">
  <defs>
    <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stop-color="#06121f"/>
      <stop offset="0.65" stop-color="#0A2540"/>
      <stop offset="1" stop-color="#0E7490"/>
    </linearGradient>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="14" stdDeviation="18" flood-color="#000" flood-opacity="0.35"/>
    </filter>
  </defs>
  <rect width="1200" height="520" fill="url(#bg)"/>
  <path d="M0 430 C180 350 310 470 510 390 C690 320 790 210 1200 285 L1200 520 L0 520 Z" fill="${accent}" opacity="0.18"/>
  <circle cx="1010" cy="115" r="92" fill="${accent}" opacity="0.22"/>
  <circle cx="1095" cy="175" r="42" fill="#ffffff" opacity="0.14"/>
  <g filter="url(#shadow)">
    <rect x="95" y="92" width="285" height="280" rx="8" fill="#ffffff" opacity="0.10" stroke="#ffffff" stroke-opacity="0.22"/>
    <rect x="425" y="122" width="285" height="220" rx="8" fill="#ffffff" opacity="0.12" stroke="#ffffff" stroke-opacity="0.24"/>
    <rect x="755" y="92" width="285" height="280" rx="8" fill="#ffffff" opacity="0.10" stroke="#ffffff" stroke-opacity="0.22"/>
  </g>
  <path d="M380 235 H425 M710 235 H755" stroke="${accent}" stroke-width="12" stroke-linecap="round"/>
  <text x="120" y="180" fill="#fff" font-family="Inter, Arial, sans-serif" font-size="42" font-weight="900">${title}</text>
  <text x="120" y="235" fill="#dbeafe" font-family="Inter, Arial, sans-serif" font-size="25" font-weight="700">Learn the rule</text>
  <text x="455" y="215" fill="#fff" font-family="Inter, Arial, sans-serif" font-size="34" font-weight="900">Use facts</text>
  <text x="455" y="260" fill="#dbeafe" font-family="Inter, Arial, sans-serif" font-size="22" font-weight="700">Keep it simple</text>
  <text x="785" y="180" fill="#fff" font-family="Inter, Arial, sans-serif" font-size="36" font-weight="900">Better RP</text>
  <text x="785" y="235" fill="#dbeafe" font-family="Inter, Arial, sans-serif" font-size="25" font-weight="700">Fair scenes</text>
  <rect x="120" y="300" width="210" height="16" rx="8" fill="${accent}"/>
  <rect x="455" y="290" width="170" height="16" rx="8" fill="${accent}"/>
  <rect x="785" y="300" width="205" height="16" rx="8" fill="${accent}"/>
</svg>\n`;
}

function titleCase(s) {
  return s.split("-").map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(" ");
}
