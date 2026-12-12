import { skillPartners } from './skillPartners'

export const skillCategories = {
  Languages: { name: 'Programming Languages', move: 'Core Moves', color: '#ffcf70' },
  Frontend: { name: 'Frontend Development', move: 'Special Moves', color: '#81d6fc' },
  Backend: { name: 'Backend Development', move: 'Power Moves', color: '#eea48f' },
  Databases: { name: 'Databases', move: 'Memory Bank', color: '#8cd6b4' },
  Fundamentals: { name: 'Algorithms & CS Fundamentals', move: 'Battle Strategy', color: '#c5b1ee' },
  Tools: { name: 'Development Tools', move: 'Trainer Gear', color: '#abbfe5' },
  Learning: { name: 'Currently Learning', move: 'Moves in Training', color: '#9eddd7' },
}

const used = 'Used in Projects'
const both = ['studyforge', 'curaslot']

function skill(id, name, category, icon, description, relatedConcepts, options = {}) {
  return { id, name, category, icon, partner: skillPartners[id], accentColor: skillCategories[category].color,
    description, relatedConcepts, relatedProjectIds: [], learningStatus: 'Familiar With', featured: false, ...options }
}

// Sources: the Technical Skills, Projects, Coursework and Open Source sections of
// the résumé, the two verified Pokédex entries, and the trainer's stated preferences.
export const skills = [
  skill('cpp', 'C++', 'Languages', 'code', 'My preferred language for solving problems and working through data structures and algorithms.', ['Data structures', 'Algorithms', 'Problem solving'], { featured: true, favouriteLanguage: true }),
  skill('javascript', 'JavaScript', 'Languages', 'braces', 'I use JavaScript across frontend interfaces and server-side web applications.', ['React interfaces', 'Node.js APIs'], { learningStatus: used, relatedProjectIds: both }),
  skill('java', 'Java', 'Languages', 'coffee', 'Java is part of my programming toolkit alongside coursework in object-oriented programming.', ['Programming languages', 'Object-oriented programming']),
  skill('python', 'Python', 'Languages', 'terminal', 'Python is one of the programming languages in my technical background.', ['Programming languages']),
  skill('sql', 'SQL', 'Languages', 'query', 'I use SQL concepts in the context of relational databases and database management systems.', ['Relational data', 'MySQL']),
  skill('react', 'React', 'Frontend', 'react', 'I build user interfaces for document-based learning and appointment management with React.', ['Frontend components', 'Role-specific interfaces'], { learningStatus: used, relatedProjectIds: both }),
  skill('tailwind', 'Tailwind CSS', 'Frontend', 'layers', 'I use Tailwind utilities and shared theme tokens for this portfolio’s responsive interface.', ['Responsive styling', 'Design tokens'], { learningStatus: used }),
  skill('vite', 'Vite', 'Tools', 'vite', 'Vite runs the local development server and builds this portfolio for production.', ['Development server', 'Production builds'], { learningStatus: used }),
  skill('node', 'Node.js', 'Backend', 'server', 'I use Node.js to run the server-side applications behind StudyForge and CuraSlot.', ['API services', 'JavaScript runtime'], { learningStatus: used, relatedProjectIds: both }),
  skill('express', 'Express', 'Backend', 'route', 'I organise authentication, document and appointment workflows into Express routes.', ['Routing', 'REST APIs'], { learningStatus: used, relatedProjectIds: both }),
  skill('rest', 'REST APIs', 'Backend', 'network', 'I design endpoints for authentication, document handling and appointment scheduling.', ['Protected resources', 'API design'], { learningStatus: used, relatedProjectIds: both }),
  skill('jwt', 'JWT', 'Backend', 'key', 'I use signed tokens to authenticate requests to protected project resources.', ['Authentication', 'Access control'], { learningStatus: used, relatedProjectIds: both }),
  skill('bullmq', 'BullMQ', 'Backend', 'workflow', 'StudyForge moves document ingestion into a background worker so API requests can finish independently.', ['Job queues', 'Asynchronous processing'], { learningStatus: used, relatedProjectIds: ['studyforge'] }),
  skill('rag', 'Retrieval-augmented generation', 'Backend', 'search', 'StudyForge retrieves passages from an uploaded PDF to ground answers in that document.', ['Document retrieval', 'Context-aware responses'], { learningStatus: used, relatedProjectIds: ['studyforge'] }),
  skill('mongodb', 'MongoDB', 'Databases', 'database', 'I use MongoDB for application data, including CuraSlot’s users and appointments.', ['Document schemas', 'Data modelling'], { learningStatus: used, relatedProjectIds: both }),
  skill('mysql', 'MySQL', 'Databases', 'table', 'My database background includes MySQL and coursework in database management systems.', ['SQL', 'Relational databases']),
  skill('dsa', 'Data Structures & Algorithms', 'Fundamentals', 'network', 'Competitive programming is where I practise choosing data structures and designing algorithms to solve problems.', ['Problem solving', 'Competitive programming', 'C++']),
  skill('oop', 'Object-Oriented Programming', 'Fundamentals', 'boxes', 'Object-oriented programming is part of my computer engineering coursework.', ['Programming paradigms', 'Software engineering']),
  skill('cs', 'Computer systems', 'Fundamentals', 'cpu', 'My coursework covers how operating systems, databases and computer networks support software.', ['Operating systems', 'Computer networks', 'Database management']),
  skill('computer-networks', 'Computer Networks', 'Fundamentals', 'network', 'Understanding of networking principles, network protocols, OSI and TCP/IP models, IP addressing and network communication.', ['OSI Model', 'TCP/IP', 'HTTP/HTTPS', 'DNS', 'Routing', 'Subnetting']),
  skill('dbms', 'Database Management Systems (DBMS)', 'Fundamentals', 'database', 'My database management coursework connects relational concepts with SQL and MySQL. In CuraSlot, I modelled users and appointments in MongoDB.', ['Relational databases', 'SQL', 'Data modelling'], { relatedProjectIds: ['curaslot'] }),
  skill('software-engineering', 'Software Engineering', 'Fundamentals', 'workflow', 'My computer engineering coursework includes software engineering. In StudyForge, I separated document processing from the request that uploads the PDF.', ['Software design', 'Background processing', 'Software testing'], { relatedProjectIds: ['studyforge'], learningStatus: used }),
  skill('os', 'Operating Systems (OS)', 'Fundamentals', 'cpu', 'I studied operating systems as part of my computer engineering degree. Ubuntu is also part of my development toolkit.', ['Processes', 'Resource management', 'Linux']),
  skill('testing', 'Software testing', 'Fundamentals', 'check', 'I studied software testing as part of my computer engineering degree.', ['Software engineering', 'Software testing']),
  skill('git', 'Git & GitHub', 'Tools', 'branch', 'I contributed a merged documentation update to the SIPNET ecosystem model through the PEcAn project.', ['Version control', 'Pull requests', 'Open source'], { learningStatus: used }),
  skill('docs', 'MkDocs & Markdown', 'Tools', 'book', 'I updated the SIPNET nitrogen-cycle documentation and parameter definitions to match the implemented model.', ['Technical writing', 'Scientific documentation'], { learningStatus: used }),
  skill('linux', 'Linux (Ubuntu)', 'Tools', 'terminal', 'Ubuntu is the Linux environment listed in my development toolkit.', ['Linux', 'Operating systems']),
  skill('postman', 'Postman', 'Tools', 'send', 'My API development toolkit includes Postman for working with HTTP requests.', ['HTTP requests', 'REST APIs']),
  skill('docker', 'Docker', 'Tools', 'boxes', 'Docker is part of my development tooling background.', ['Containers']),
  skill('kubernetes', 'Kubernetes', 'Tools', 'workflow', 'My tooling background includes familiarity with Kubernetes.', ['Container orchestration']),
  skill('ai-agents', 'AI Agents', 'Learning', 'spark', 'I’m exploring how language models use tools and how those steps fit together in an agent.', ['Learning goal: tool calling', 'Learning goal: agent architecture'], { learningStatus: 'Currently Learning' }),
]
