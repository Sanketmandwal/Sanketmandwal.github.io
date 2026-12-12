import dashboard from '../assets/projects/studyforge/Dashboard.webp'
import chat from '../assets/projects/studyforge/Chat.webp'
import flashcard from '../assets/projects/studyforge/Flashcard.webp'

// Content sources are the portfolio résumé and the README at each githubUrl.
// Empty fields indicate that the corresponding information has not been supplied.
export const projects = [
  {
    id: 'studyforge', entryNumber: '001', name: 'StudyForge',
    tagline: 'An AI study companion for PDFs',
    shortDescription: 'Upload a document, ask questions about its contents, and revisit the material through quizzes and flashcards.',
    fullDescription: 'StudyForge gives students several ways to study the same document. They can read a summary, ask a follow-up question in context, or practise recalling the material.',
    category: 'Education', featured: false, status: null,
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'BullMQ', 'Google Gemini'],
    features: ['Document-grounded chat with conversation history', 'Flashcard sets and quizzes with explanations', 'Background PDF processing with progress status'],
    screenshots: [
      { src: dashboard, label: 'Dashboard', alt: 'StudyForge dashboard showing documents, flashcard sets, quiz activity and study insights.' },
      { src: chat, label: 'Document chat', alt: 'A student asks a question about HTML and receives an explanation with a code example.' },
      { src: flashcard, label: 'Flashcards', alt: 'A flashcard asks about the purpose of HTML and offers a reveal control.' },
    ],
    problemStatement: 'Students need a way to ask questions and practise recall while learning from static PDF material.',
    solution: 'Retrieve relevant passages from the uploaded PDF and use them as context for explanations and study exercises.',
    architecture: 'React communicates with an Express API backed by MongoDB. A BullMQ worker processes uploaded documents. Retrieved text chunks supply context to Gemini.',
    technicalDecisions: ['Move document ingestion to background workers so API requests can finish independently.', 'Use JWT authentication and check document ownership before serving protected resources.'],
    challenges: [], learnings: [], githubUrl: 'https://github.com/Sanketmandwal/StudyForge-AI-Learning-Assistant',
    demoUrl: 'https://studyforge-mu.vercel.app/', developmentPeriod: null,
    relatedSkills: ['Full-stack development', 'Retrieval-augmented generation', 'Background processing'],
  },
  {
    id: 'curaslot', entryNumber: '002', name: 'CuraSlot', tagline: 'Doctor appointment booking',
    shortDescription: 'Patients book visits, doctors manage appointments, and administrators oversee bookings and doctor profiles.',
    fullDescription: 'CuraSlot brings patient, doctor and administrative workflows into a single appointment system with role-specific interfaces.',
    category: 'Healthcare', featured: false, status: null,
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Cloudinary', 'Razorpay'],
    features: ['Patient booking and profile management', 'Doctor appointment management', 'Administrative oversight of doctors and bookings'],
    screenshots: [], problemStatement: null, solution: null,
    architecture: 'Client and administrative React frontends use a Node.js and Express server. MongoDB stores users and appointments, and Cloudinary handles media.',
    technicalDecisions: ['Use JWTs for authenticated requests and bcrypt for password hashing.'],
    challenges: [], learnings: [], githubUrl: 'https://github.com/Sanketmandwal/CuraSlot',
    demoUrl: null, developmentPeriod: null, relatedSkills: ['Full-stack development', 'REST API design', 'Data modelling'],
  },
]
