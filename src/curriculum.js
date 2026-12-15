// Final learning sequence (approved order):
// Setup → Core Java → Maven + first Boot project → Spring core → HTTP/REST →
// SQL/JDBC/JPA → Security/JWT → Testing/Production → Portfolio/Interviews → Advanced.
// Topic content lives in data.js + extra-topics.js; descriptive layer in details.js.
import { PHASES as LIBRARY } from './data.js'
import { EXTRA_TOPICS } from './extra-topics.js'
import { DETAILS } from './details.js'

const byId = {}
for (const phase of LIBRARY) for (const t of phase.topics) byId[t.id] = t
for (const t of EXTRA_TOPICS) byId[t.id] = t

// Title fixes where a topic was split
const RENAMES = {
  collections: 'Collections I: List, sorting & Comparator',
  'threads-jdbc': 'Multithreading basics',
}

function pick(ids) {
  return ids.map((id) => {
    const t = byId[id]
    if (!t) throw new Error(`Curriculum references missing topic: ${id}`)
    const d = DETAILS[id] || {}
    return { ...t, title: RENAMES[id] || t.title, overview: d.overview || t.what, usedIn: d.usedIn || '' }
  })
}

const oldBoss = (i) => LIBRARY[i].boss

export const PHASES = [
  {
    id: 'p0', icon: '🧭', title: 'Phase 0 · Setup Only', weeks: 'Days 1–2', color: '#38bdf8',
    tagline: 'Prepare your laptop: JDK, IDE, terminal and Git. No SQL, no Maven, no HTTP yet — those come when you actually need them.',
    outcome: 'You can create a Java project, run it, and push it to GitHub.',
    boss: [
      { q: 'Which Java version should you install for Spring Boot 3?', options: ['Java 8', 'Java 11', 'Java 17 or 21 (LTS)', 'Any version'], answer: 2, explain: 'Spring Boot 3 requires Java 17+; 21 LTS is the recommended choice.' },
      { q: 'What does git commit do?', options: ['Uploads to GitHub', 'Saves a snapshot in local history', 'Deletes changes', 'Creates a branch'], answer: 1, explain: 'Commit saves locally; push uploads commits to GitHub.' },
      { q: 'javac is part of...', options: ['JRE only', 'JDK', 'Browser', 'Maven'], answer: 1, explain: 'The compiler javac ships with the JDK, which is what developers install.' },
    ],
    topics: pick(['setup', 'git']),
  },
  {
    id: 'p1', icon: '☕', title: 'Phase 1 · Core Java Revision', weeks: 'Weeks 1–3', color: '#f59e0b',
    tagline: 'Rebuild Java from basics: variables and loops first, then OOP, collections, streams and modern Java. Code every topic cold — recognition is not learning.',
    outcome: 'You can write small Java programs unaided, explain OOP, and use collections, streams and interfaces confidently.',
    boss: oldBoss(1),
    topics: pick([
      'java-basics-1', 'java-operators-input', 'java-conditions-loops', 'java-methods',
      'java-arrays', 'java-strings', 'classes-objects', 'oop', 'interfaces', 'exceptions',
      'collections', 'collections-set-map', 'generics', 'streams', 'modern-java',
      'annotations', 'threads-jdbc',
    ]),
  },
  {
    id: 'p2', icon: '🚀', title: 'Phase 2 · Maven & First Spring Boot Project', weeks: 'Week 4', color: '#06b6d4',
    tagline: 'Now Maven makes sense: you need it to build a real project. Create, configure and run your first Spring Boot application.',
    outcome: 'You can generate a Boot project, explain pom.xml and starters, use profiles, and run the app three ways.',
    boss: oldBoss(3),
    topics: pick(['maven', 'initializr', 'starters-autoconfig', 'properties-profiles', 'logging']),
  },
  {
    id: 'p3', icon: '🌱', title: 'Phase 3 · Spring Core Concepts', weeks: 'Week 5', color: '#22c55e',
    tagline: 'The heart of Spring, learned inside Boot (no old XML Spring first): IoC, dependency injection, beans, layers, scopes and proxies.',
    outcome: 'You can explain how Spring creates and wires objects, and organize an app into Controller → Service → Repository.',
    boss: oldBoss(2),
    topics: pick(['ioc-di', 'beans-context', 'stereotypes', 'scopes-lifecycle', 'config-bean']),
  },
  {
    id: 'p4', icon: '🌐', title: 'Phase 4 · HTTP, REST & API Development', weeks: 'Weeks 6–7', color: '#8b5cf6',
    tagline: 'HTTP first, then controllers, DTOs, validation, clean errors, pagination and CORS — APIs your React frontend will love.',
    outcome: 'A complete Todo/Notes REST API (in-memory first) tested in Postman and connected to a React page.',
    boss: oldBoss(4),
    topics: pick(['http', 'controllers', 'dto-body', 'validation', 'errors', 'responseentity', 'pagination']),
  },
  {
    id: 'p5', icon: '🗄️', title: 'Phase 5 · SQL, JDBC & Database with JPA', weeks: 'Weeks 8–9', color: '#ec4899',
    tagline: 'SQL exactly when you need it: tables and joins, then JDBC, then entities, relationships, repositories, transactions and the N+1 trap.',
    outcome: 'Your API persisted in MySQL/PostgreSQL with proper relationships, transactions and migrations.',
    boss: oldBoss(5),
    topics: pick(['sql', 'jdbc', 'jpa-entities', 'relationships', 'repositories', 'jpql', 'transactions', 'nplus1']),
  },
  {
    id: 'p6', icon: '🔐', title: 'Phase 6 · Spring Security & JWT', weeks: 'Week 10', color: '#ef4444',
    tagline: 'Authentication, BCrypt password hashing, roles, the security filter chain and JWT end-to-end.',
    outcome: 'Register/login with JWT and role-protected endpoints, connected to a React login flow.',
    boss: oldBoss(6),
    topics: pick(['security-basics', 'passwords-roles', 'jwt', 'cors-oauth']),
  },
  {
    id: 'p7', icon: '🧪', title: 'Phase 7 · Testing & Production', weeks: 'Week 11', color: '#14b8a6',
    tagline: 'JUnit, Mockito, MockMvc, Swagger, Actuator, Docker, CI and deployment — turn projects into job-ready work.',
    outcome: 'One project live with tests, API docs, Docker setup and a deployed link.',
    boss: oldBoss(7),
    topics: pick(['junit-mockito', 'integration-tests', 'swagger-actuator', 'docker-deploy']),
  },
  {
    id: 'p8', icon: '🏆', title: 'Phase 8 · Portfolio Projects & Interviews', weeks: 'Weeks 12–13', color: '#eab308',
    tagline: 'Convert learning into proof: polished projects, GitHub evidence, and structured Java/Spring/SQL interview preparation.',
    outcome: 'Strong GitHub projects you can explain in 2 minutes, and applications going out for Java full-stack roles.',
    boss: [
      { q: 'Strongest resume project signal?', options: ['Many half-finished projects', 'One complete deployed project with tests and README', 'Only certificates', 'Tutorial screenshots'], answer: 1, explain: 'Depth, completeness and live evidence beat quantity.' },
      { q: 'Best way to answer "What is dependency injection?"', options: ['Definition only', 'Definition + why + example from your project', 'Say you used @Autowired', 'Skip it'], answer: 1, explain: 'Project usage proves real understanding.' },
      { q: 'Your project has a feature you cannot explain. Best move?', options: ['Bluff confidently', 'Remove it or learn it before interviews', 'Hide the repo', 'Blame the tutorial'], answer: 1, explain: 'Interviewers test claims; explainability is the rule.' },
    ],
    topics: pick(['portfolio-projects', 'interview-prep']),
  },
  {
    id: 'p9', icon: '👑', title: 'Phase 9 · Advanced (After Job-Ready)', weeks: 'Week 14+', color: '#f97316',
    tagline: 'Only after the core is strong and applications are out: Redis, messaging, microservices, Spring AI and real-time features.',
    outcome: 'One advanced feature added to your portfolio project, with honest understanding of trade-offs.',
    boss: oldBoss(8),
    topics: pick(['caching', 'messaging', 'microservices', 'spring-ai', 'websockets-graphql']),
  },
]
