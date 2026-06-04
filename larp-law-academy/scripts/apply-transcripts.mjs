import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = decodeURIComponent(new URL("..", import.meta.url).pathname).replace(/^\/([A-Z]:)/, "$1");
const dataDir = join(root, "data");
const contentDir = join(root, "content", "transcripts");

mkdirSync(contentDir, { recursive: true });

const modulesPath = join(dataDir, "modules.json");
const quizzesPath = join(dataDir, "quizzes.json");
const modulesData = JSON.parse(readFileSync(modulesPath, "utf8"));
const quizzesData = JSON.parse(readFileSync(quizzesPath, "utf8"));

const module1 = [
  {
    slug: "what-is-roleplay-erlc",
    title: "Lesson 1: What is Roleplay in ER:LC?",
    intro: "In ER:LC, players act as real people in a big city called Los Angeles. You can be a cop, criminal, doctor, lawyer, judge, or government leader.",
    tip: "Good roleplay means staying in character and making smart decisions. Do not try to win every scene. Try to make the story better.",
    terms: [
      ["Roleplay", "Acting as a character in a shared story with other players."],
      ["ER:LC", "Emergency Response: Liberty County, the Roblox game used for LARP scenes."],
      ["In character", "Speaking and acting as your roleplay character, not as yourself."]
    ],
    sections: [
      ["The simple idea", ["Roleplay means you act like a character.", "Your character should have a job, goal, and reason for actions.", "Good scenes feel like a city story, not a random fight."]],
      ["Common ER:LC roles", ["Police stop cars, investigate crimes, and write reports.", "Lawyers help clients and speak in court.", "Judges listen, control hearings, and make fair decisions.", "Government leaders make rules and manage city problems."]],
      ["What makes RP good", ["Stay calm, even when your character is angry.", "Give other players a chance to speak.", "Use clear actions like: \"I show my ID\" or \"I request a lawyer.\""]],
      ["What to avoid", ["Do not break character to insult people.", "Do not invent facts after the scene.", "Do not use law words only to annoy other players."]]
    ],
    why: ["It helps new players understand the point of the server.", "It makes police, court, and government scenes more realistic.", "It keeps scenes fair for players from many countries."],
    examples: [["Traffic stop scene", ["A police officer explains the reason for the stop.", "The driver stays in character and answers clearly.", "If there is a dispute, a lawyer can use the facts later."]]]
  },
  {
    slug: "what-is-larp",
    title: "Lesson 2: What is LARP?",
    intro: "LARP means Los Angeles Roleplay. It is a private ER:LC server with its own city government, courts, and legal rules.",
    tip: "Think of LARP like a playable city. The law is there to help the city feel alive.",
    terms: [
      ["LARP", "Los Angeles Roleplay, the ER:LC roleplay community."],
      ["Private server", "A special ER:LC server with its own rules and staff."],
      ["City government", "The roleplay government that includes the Mayor, Council, offices, and courts."]
    ],
    sections: [
      ["What LARP adds", ["Players can hold elections.", "City Council can make ordinances.", "Courts can hear civil and criminal cases.", "Departments can be sued or defend themselves."]],
      ["Why law exists here", ["Law gives players a fair way to solve problems.", "Law turns arguments into court scenes.", "Law helps police know what they can and cannot do."]],
      ["LARP is not real law school", ["Lessons are short and practical.", "We use simple English.", "The goal is better roleplay, not real legal advice."]],
      ["What you can do", ["Play as a lawyer or judge.", "File a complaint after a bad scene.", "Learn your rights during police interactions.", "Help your department make cleaner reports."]]
    ],
    why: ["Learning LARP Law helps you have more fun and realistic roleplay.", "You can join court and government scenes with confidence.", "You can explain your point without long arguments."],
    examples: [["Government RP", ["A new traffic rule is proposed.", "Council votes on an ordinance.", "Police later enforce it if they have authority."]]]
  },
  {
    slug: "why-law-makes-rp-better",
    title: "Lesson 3: Why Law Makes RP Better",
    intro: "Law gives players a shared rulebook. It helps everyone know what is fair, what is allowed, and what happens next.",
    tip: "Use law to organize a scene, not to stop a scene. The best legal RP creates more story.",
    terms: [["Fairness", "Giving each side a real chance."], ["Rule", "A standard players can follow."], ["Dispute", "A disagreement that needs a decision."]],
    sections: [
      ["Law creates structure", ["Police need reasons for stops and searches.", "Lawyers need facts and evidence.", "Judges need rules and clear requests."]],
      ["Law reduces drama", ["A player can say, \"Let us take this to court.\"", "The court can decide instead of chat turning into an argument.", "A written order gives everyone a final answer."]],
      ["Law rewards good evidence", ["Screenshots help.", "Bodycam clips help.", "Clear timelines help more than yelling."]],
      ["Law keeps power balanced", ["Police have authority, but rights still exist.", "Government can make rules, but courts can review them.", "Departments can be sued when a case fits."]]
    ],
    why: ["Players get better scenes and less confusion.", "Court RP becomes a reward after a strong scene.", "Departments learn to document actions better."],
    examples: [["Bad arrest dispute", ["A player says the arrest had no reason.", "The officer shows the facts they saw.", "The judge decides if probable cause existed."]]]
  },
  {
    slug: "your-character-and-law",
    title: "Lesson 4: Your Character and the Law",
    intro: "Your character can make choices inside the law system. A citizen, officer, lawyer, judge, or official will use the law in different ways.",
    tip: "Before a scene, ask: What does my character know, want, and have proof for?",
    terms: [["Character", "The person you act as in roleplay."], ["Citizen", "A normal person in the city."], ["Official", "A person holding a government role."]],
    sections: [
      ["Citizens", ["Can ask if they are free to leave.", "Can refuse consent to a search.", "Can file complaints or lawsuits when rights are violated."]],
      ["Police", ["Must explain stops with facts.", "Must use force carefully.", "Should write reports and save evidence."]],
      ["Lawyers", ["Listen to clients.", "File clear claims or defenses.", "Speak respectfully to the court."]],
      ["Judges and officials", ["Judges must be fair and calm.", "Officials must use only the power their office has.", "Conflicts of interest should be handled with recusal."]]
    ],
    why: ["Different roles have different powers.", "Knowing your role stops powergaming.", "Good role separation makes the city feel real."],
    examples: [["Citizen choice", ["A driver says, \"I do not consent to a search.\"", "The officer must use another legal reason or stop the search.", "The scene stays calm because both sides know the rule."]]]
  },
  {
    slug: "who-uses-larp-law",
    title: "Lesson 5: Who Uses LARP Law?",
    intro: "LARP Law is not only for lawyers. Police, judges, government leaders, business owners, and normal citizens all use it.",
    tip: "If you are unsure who handles a problem, start with the simplest question: Is this police, court, or government?",
    terms: [["Plaintiff", "The person who starts a civil case."], ["Defendant", "The person or department responding to a case."], ["Prosecutor", "The government lawyer in a criminal case."]],
    sections: [
      ["Police use law", ["They decide when to stop, search, arrest, or release.", "They collect evidence.", "They may testify in court."]],
      ["Lawyers use law", ["They protect clients.", "They write filings.", "They argue facts and rules."]],
      ["Courts use law", ["Judges run hearings.", "Juries can decide facts when used.", "The Supreme Court can review appeals."]],
      ["Government uses law", ["Council makes ordinances.", "The Mayor may issue executive orders.", "The City Clerk keeps public records."]]
    ],
    why: ["Every role gets better when players understand the same basic rules.", "A police scene can become a civil case, criminal case, or government complaint.", "Shared words make RP faster."],
    examples: [["One event, many roles", ["A police chase ends in a crash.", "A victim asks for damages.", "A prosecutor reviews criminal charges.", "A judge decides what evidence is allowed."]]]
  },
  {
    slug: "your-first-court-scene",
    title: "Lesson 6: Your First Court Scene",
    intro: "Court can feel scary at first. In LARP, court should be clear, fast, and respectful.",
    tip: "Speak in short lines. If you do not know the formal words, say the idea clearly.",
    terms: [["Your Honor", "A respectful way to speak to a judge."], ["Evidence", "Proof, like screenshots, clips, reports, or witnesses."], ["Ruling", "A judge's decision."]],
    sections: [
      ["Before court", ["Know what happened.", "Know what you want.", "Bring evidence in a simple order."]],
      ["During court", ["Let the judge control the room.", "Do not interrupt.", "Answer the question asked."]],
      ["What lawyers say", ["\"Your Honor, the issue is...\"", "\"The evidence shows...\"", "\"We ask the court to...\""]],
      ["After court", ["Respect the decision.", "Follow court orders.", "If allowed, appeal a final decision to the Supreme Court."]]
    ],
    why: ["New players can join court without feeling lost.", "Short court scenes are easier for everyone.", "Good manners make judges more willing to listen."],
    examples: [["Small civil hearing", ["The plaintiff explains the claim.", "The defendant answers.", "The judge asks for proof.", "The judge orders payment or dismisses the claim."]]]
  },
  {
    slug: "simple-english-legal-talk",
    title: "Lesson 7: Simple English Legal Talk",
    intro: "Legal words can be confusing. In this academy, simple English is better than complicated speeches.",
    tip: "If a word is hard, explain it in one sentence. Clear beats fancy.",
    terms: [["Claim", "What one side says happened and wants fixed."], ["Defense", "The answer to a claim or charge."], ["Plain English", "Simple words that most players can understand."]],
    sections: [
      ["Use short words", ["Say \"proof\" if \"evidence\" confuses people.", "Say \"fair chance\" when explaining due process.", "Say \"permission\" when explaining consent."]],
      ["Use short sentences", ["One idea per sentence.", "One request at a time.", "Do not stack many legal words together."]],
      ["Help non-native speakers", ["Avoid slang in serious scenes.", "Type key points if voice is confusing.", "Repeat calmly when asked."]],
      ["Translate legal ideas", ["Probable cause means strong facts.", "Detained means not free to leave.", "Appeal means asking a higher court to review."]]
    ],
    why: ["Many players are teenagers or non-native English speakers.", "Simple language keeps scenes inclusive.", "Judges can decide faster when arguments are clear."],
    examples: [["Better wording", ["Hard: \"This detention violates constitutional due process.\"","Simple: \"Police held me with no clear reason and no chance to explain.\""]]]
  },
  {
    slug: "how-academy-works",
    title: "Lesson 8: How the Academy Works",
    intro: "The academy is built for quick learning. Each lesson is short, visual, and ends with a mini quiz.",
    tip: "Do one lesson before a shift or court scene. Small practice adds up fast.",
    terms: [["Module", "A group of lessons about one topic."], ["Mini quiz", "A short quiz at the end of a lesson."], ["Certificate", "A printable reward after finishing the main course."]],
    sections: [
      ["Learn in modules", ["Start with roleplay basics.", "Move into rights, government, courts, civil cases, criminal cases, police, and legal skills.", "Finish with becoming a lawyer in LARP."]],
      ["Use slide mode", ["Each lesson can be viewed like a mini presentation.", "Slides are useful for training sessions.", "Teachers can read one section at a time."]],
      ["Track progress", ["Progress saves on your device.", "Passed quizzes save best scores.", "Badges reward milestones."]],
      ["Review later", ["Use search to find a topic.", "Use the glossary to learn words.", "Use transcripts for review and improvement."]]
    ],
    why: ["Players can learn without reading a giant charter.", "Departments can use lessons for training.", "The certificate gives a fun goal."],
    examples: [["Training night", ["A trainer opens slide mode.", "Cadets answer the mini quiz.", "Players practice one police stop using the lesson."]]]
  }
];

const module2 = [
  makeRightsLesson("intro-rights-larp", "Lesson 1: Introduction to Rights in LARP", "The LARP Constitution gives everyone important rights. These rights protect players from unfair government action.", "Rights are tools for fair scenes. Use them calmly and explain the facts.", [["Right", "A protection that belongs to people."], ["Government action", "Something done by the city, court, officer, or official."], ["Fair treatment", "Being treated with the same basic respect and rules as others."]]),
  makeRightsLesson("freedom-of-speech", "Lesson 2: Freedom of Speech", "You can speak, write, and share ideas freely in LARP. The government cannot stop you unless there is a very strong reason.", "You can criticize leaders, but stay respectful in roleplay. Speech protection is not permission to harass players.", [["Speech", "Words, posts, signs, or messages."], ["Press", "News or reporting about public issues."], ["Public safety", "Protecting people from immediate danger."]]),
  makeRightsLesson("petition-and-assembly", "Lesson 3: Petition and Assembly", "Players can peacefully gather and ask the government to fix problems. Public meetings should usually be open.", "A protest can be strong RP. Keep it peaceful, clear, and connected to a real issue.", [["Petition", "A request asking government to fix something."], ["Assembly", "A peaceful group meeting or protest."], ["Public meeting", "A government meeting people can observe."]]),
  makeRightsLesson("privacy-basics", "Lesson 4: Privacy", "Players have privacy in personal affairs. The government should not intrude without a strong reason, and private communications usually need a warrant.", "Do not demand private messages unless a judge has approved it or the rules clearly allow it.", [["Privacy", "Control over personal affairs and communications."], ["Warrant", "Court permission for a search or seizure."], ["Private communication", "A message or conversation not meant for the public."]]),
  makeRightsLesson("due-process", "Lesson 5: Due Process", "Due process means notice, a chance to be heard, and a fair decision-maker. It matters when the government takes liberty, property, licenses, or privileges.", "If you punish someone, explain the reason and give them a chance to answer.", [["Notice", "Telling a person what action is being taken and why."], ["Hearing", "A chance to explain your side."], ["Impartial", "Fair and not biased."]]),
  makeRightsLesson("equal-protection", "Lesson 6: Equal Protection", "Equal protection means similar people should be treated the same unless there is a good reason. Rules cannot be random or unfair.", "Do not target a player because you dislike them. Use facts, not personal feelings.", [["Equal protection", "The right to fair treatment under the law."], ["Arbitrary", "Random or without a fair reason."], ["Rational basis", "A basic reasonable reason for a rule."]]),
  makeRightsLesson("search-and-seizure", "Lesson 7: Search and Seizure", "People are protected from unreasonable searches and seizures. Warrants need probable cause and must describe what is searched or taken.", "Before searching, say the legal reason: consent, warrant, probable cause, safety, or another valid reason.", [["Search", "Looking for evidence on a person, car, place, or record."], ["Seizure", "Taking property or stopping a person."], ["Probable cause", "Facts that make a reasonable person believe a crime or evidence exists."]]),
  makeRightsLesson("rights-of-accused", "Lesson 8: Rights of the Accused", "A person accused of a crime has trial rights. These include counsel, silence, witnesses, public trial, and protection from double jeopardy.", "If a suspect asks for a lawyer, slow down and handle questioning carefully.", [["Counsel", "A lawyer who helps the accused."], ["Self-incrimination", "Being forced to help prove yourself guilty."], ["Double jeopardy", "Being tried twice for the same offense after a final result."]]),
  makeRightsLesson("bail-and-punishment", "Lesson 9: Bail and Punishment", "Bail helps people leave custody while a case continues. Fines and punishments cannot be excessive, cruel, or unusual.", "Keep punishments playable. The goal is fair consequences, not ruining someone's night.", [["Bail", "Money or conditions for release before trial."], ["Excessive", "Too much for the situation."], ["Restitution", "Payment to help a victim recover."]]),
  makeRightsLesson("property-travel-victims", "Lesson 10: Property, Travel, and Victims", "The Charter also protects property, travel, and victims. Property cannot be taken for public use without fair compensation, and victims deserve respect and notice.", "Victims are part of the scene too. Let them speak, claim losses, and receive updates when possible.", [["Property", "Money, vehicles, items, or business interests."], ["Right to travel", "The basic freedom to move around the city."], ["Victim", "A person harmed by a crime."]])
];

applyModule("welcome-to-larp-law", module1, "welcome");
applyModule("constitutional-basics", module2, "rights");
refreshCheckpointQuizzes();
writeFileSync(modulesPath, `${JSON.stringify(modulesData, null, 2)}\n`);
writeFileSync(quizzesPath, `${JSON.stringify(quizzesData, null, 2)}\n`);
exportTranscripts();

console.log("Applied full transcripts for Modules 1 and 2.");

function applyModule(moduleId, lessons, moduleVisual) {
  const module = modulesData.modules.find(m => m.id === moduleId);
  if (!module) throw new Error(`Missing module ${moduleId}`);
  module.lessons = lessons.map((lesson, index) => buildLesson(module, lesson, index, moduleVisual));
  module.estimatedMinutes = module.lessons.length * 7;
}

function buildLesson(module, src, index, moduleVisual) {
  const existing = module.lessons[index] || {};
  const images = ["welcome", "rights", "traffic", "court", "evidence", "filing", "branches", "ethics"];
  const sectionImages = [moduleVisual, images[(index + 2) % images.length], images[(index + 4) % images.length], images[(index + 6) % images.length]];
  return {
    ...existing,
    id: src.slug,
    title: src.title,
    heroImage: `./assets/images/generated/${moduleVisual}.svg`,
    intro: src.intro,
    roleplayTip: src.tip,
    sections: src.sections.map(([heading, bullets], i) => ({
      heading,
      image: `./assets/images/generated/${sectionImages[i]}.svg`,
      bullets
    })),
    whyThisMatters: src.why,
    realVsLarp: [
      {
        real: "Real law is slower, stricter, and can involve many courts and agencies.",
        larp: "LARP law is faster and simpler so players can finish scenes and keep roleplaying."
      },
      {
        real: "Real lawyers may spend months on filings, evidence, and hearings.",
        larp: "LARP players use short filings, screenshots, clips, witnesses, and quick hearings."
      }
    ],
    keyTerms: src.terms.map(([term, simple]) => ({ term, simple })),
    larpExamples: src.examples.map(([title, steps]) => ({ title, steps })),
    miniQuiz: makeMiniQuiz(src)
  };
}

function makeRightsLesson(slug, title, intro, tip, terms) {
  const core = terms[0][0];
  return {
    slug,
    title,
    intro,
    tip,
    terms,
    sections: [
      ["The simple rule", [`**${core}** protects players from unfair government action.`, "The rule matters most when police, courts, or officials use power.", "A private player argument is not always a constitutional rights issue."]],
      ["How it appears in LARP", ["A traffic stop can raise rights questions.", "A court case can ask if evidence should be used.", "A government decision can be challenged if it was unfair."]],
      ["What to say", ["Start with the facts.", "Name the right in simple English.", "Ask for one clear fix: release, dismissal, money, order, or review."]],
      ["Common mistake", ["Do not yell \"my rights\" with no facts.", "Do not use rights to avoid all consequences.", "Do not turn every small issue into a huge trial."]]
    ],
    why: ["Rights make police and government RP fair.", "Rights help judges decide disputes with the same standards.", "Rights protect players while still allowing good law enforcement scenes."],
    examples: [["Rights scene", ["A player says a search was unfair.", "The officer explains the reason for the search.", "The judge checks the facts and decides if the evidence can be used."]]]
  };
}

function makeMiniQuiz(src) {
  const mainTerm = src.terms[0][0];
  return {
    passingScore: 70,
    questions: [
      {
        prompt: `What is the main idea of ${src.title.replace(/^Lesson \d+: /, "")}?`,
        choices: ["Make roleplay clearer and fairer", "Make every scene take hours", "Ignore the facts"],
        answerIndex: 0,
        explain: "The lesson is practical. It helps players make better scenes with clear rules."
      },
      {
        prompt: `What does "${mainTerm}" mean here?`,
        choices: [src.terms[0][1], "A random guess with no facts", "A way to skip roleplay"],
        answerIndex: 0,
        explain: `In this lesson, ${mainTerm} is a simple idea players can use in RP.`
      },
      {
        prompt: "What should you give the judge or other players first?",
        choices: ["Clear facts", "Insults", "A long speech with no request"],
        answerIndex: 0,
        explain: "Facts first. Then explain the rule and the result you want."
      },
      {
        prompt: "True or false: LARP law should stay simple and roleplay-friendly.",
        choices: ["True", "False"],
        answerIndex: 0,
        explain: "Correct. The academy is for practical roleplay, not full real law school."
      }
    ]
  };
}

function refreshCheckpointQuizzes() {
  for (const module of modulesData.modules.slice(0, 2)) {
    const quiz = quizzesData.quizzes.find(q => q.id === `${module.id}-quiz`);
    if (!quiz) continue;
    quiz.questions = module.lessons.slice(0, 5).map((lesson, i) => ({
      type: "mcq",
      prompt: `Checkpoint: ${lesson.title.replace(/^Lesson \d+: /, "")}`,
      choices: [
        "Use simple facts, clear rules, and fair roleplay",
        "Ignore the other side",
        "Make the scene as confusing as possible"
      ],
      answerIndex: 0,
      explain: "Good legal RP is simple, fair, and based on facts."
    }));
  }
}

function exportTranscripts() {
  const allQuizReview = [];
  const full = [];
  for (const [moduleIndex, module] of modulesData.modules.entries()) {
    const text = moduleToMarkdown(module, moduleIndex + 1, allQuizReview);
    const file = join(contentDir, `module${moduleIndex + 1}.md`);
    writeFileSync(file, text);
    full.push(text);
  }
  writeFileSync(join(contentDir, "full-academy-transcript.md"), full.join("\n\n---\n\n"));
  writeFileSync(join(contentDir, "lesson-quizzes.json"), `${JSON.stringify({ version: 1, quizzes: allQuizReview }, null, 2)}\n`);
}

function moduleToMarkdown(module, number, quizOut) {
  const lines = [`# ${module.title}`, "", `Level: ${module.level}`, `Lessons: ${module.lessons.length}`, ""];
  for (const [i, lesson] of module.lessons.entries()) {
    lines.push(`## ${lesson.title}`, "", `Hero Image: ${lesson.heroImage}`, "", lesson.intro, "", `> **LARP Roleplay Tip:** ${lesson.roleplayTip || "Use the rule to make the scene fair and clear."}`, "");
    for (const section of lesson.sections || []) {
      lines.push(`### ${section.heading}`, "", `Visual: ${section.image || "None"}`, "");
      for (const bullet of section.bullets || []) lines.push(`- ${bullet}`);
      lines.push("");
    }
    lines.push("### Why This Matters in LARP", "");
    for (const item of lesson.whyThisMatters || []) lines.push(`- ${item}`);
    lines.push("", "### Real Life vs LARP", "");
    for (const item of lesson.realVsLarp || []) {
      lines.push(`- **Real life:** ${item.real}`);
      lines.push(`- **LARP:** ${item.larp}`);
    }
    lines.push("", "### Key Terms", "");
    for (const item of lesson.keyTerms || []) lines.push(`- **${item.term}:** ${item.simple}`);
    lines.push("", "### Quiz", "");
    const quiz = { moduleId: module.id, lessonId: lesson.id, lessonTitle: lesson.title, questions: lesson.miniQuiz?.questions || [] };
    quizOut.push(quiz);
    for (const [qIndex, q] of quiz.questions.entries()) {
      lines.push(`${qIndex + 1}. ${q.prompt}`);
      (q.choices || []).forEach((choice, cIndex) => lines.push(`   ${String.fromCharCode(65 + cIndex)}) ${choice}`));
      lines.push(`   **Correct:** ${String.fromCharCode(65 + q.answerIndex)} - ${q.explain}`);
      lines.push("");
    }
    if (i < module.lessons.length - 1) lines.push("---", "");
  }
  return lines.join("\n");
}
