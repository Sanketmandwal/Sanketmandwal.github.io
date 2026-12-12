import { profile } from './profile'
import { projects } from './projects'

const studyForge = projects.find(project => project.id === 'studyforge')

// The trainer confirmed the event years, results, career selections and research acceptance.
const icpc = { id: 'icpc-2025', title: 'ICPC Asia Preliminary Contest', result: 'AIR 1294', year: '2025' }
const techNeeti = { id: 'techneeti-2025', title: 'TechNeeti Hackathon', result: 'Winner', year: '2025',
  description: 'Developed an AI-powered Emotional Analysis System.' }
const mindspark = { id: 'mindspark-2025', title: 'COEP Mindspark Hackathon', result: 'Finalist', year: '2025' }

// The other records use the public PR, the portfolio résumé, and the project index.
export const achievements = [
  {
    id: 'sipnet-docs', badgeName: 'Open Source Badge', title: 'Open Source Contribution', category: 'Open Source',
    shortDescription: 'SIPNET documentation update merged.',
    fullDescription: 'I updated SIPNET’s nitrogen-cycle documentation and scientific parameter definitions to match the ecosystem model. The PEcAn team merged the changes in pull request #342.',
    date: '2026-06-07', status: 'Pull request merged', organization: 'PEcAn Project',
    accentColor: '#72d7ac', badgeIcon: 'branch', verificationUrl: 'https://github.com/PecanProject/sipnet/pull/342', verificationLabel: 'View merged PR #342',
    relatedProjectIds: [], relatedSkillIds: ['git', 'docs'], featured: true,
  },
  {
    id: 'competitive-programming', badgeName: 'Algorithm Badge', title: 'Algorithm Badge', category: 'Problem Solving',
    shortDescription: '1000+ DSA problems solved.',
    fullDescription: 'I solved 1000+ DSA problems across LeetCode, Codeforces, and CodeChef. I achieved a Pupil rating on Codeforces and a 3-Star rating on CodeChef.',
    date: null, status: 'Milestone reached', organization: null,
    accentColor: '#f3ca66', badgeIcon: 'algorithm', verificationUrl: profile.resume, verificationLabel: 'View résumé',
    relatedProjectIds: [], relatedSkillIds: ['dsa'], featured: false,
  },
  {
    id: 'icpc-asia', badgeName: 'Competitive Badge', title: 'Competitive Badge', category: 'Competitive Programming',
    shortDescription: icpc.result, events: [icpc],
    fullDescription: `I secured ${icpc.result} in the ${icpc.title} ${icpc.year}.`,
    date: icpc.year, status: icpc.result, organization: null,
    accentColor: '#ffcf4d', badgeIcon: 'trophy', verificationUrl: null,
    relatedProjectIds: [], relatedSkillIds: ['dsa'], featured: false,
  },
  {
    id: 'hackathons', badgeName: 'Innovation Badge', title: 'Innovation Badge', category: 'Hackathons and Innovation',
    shortDescription: `${techNeeti.title} ${techNeeti.year} ${techNeeti.result}`, events: [techNeeti, mindspark],
    fullDescription: `${techNeeti.title} ${techNeeti.year} ${techNeeti.result}. ${techNeeti.description} ${mindspark.title} ${mindspark.year} ${mindspark.result}.`,
    date: techNeeti.year, status: 'Winner and finalist', organization: null,
    accentColor: '#ff7464', badgeIcon: 'energy', verificationUrl: null,
    relatedProjectIds: [], relatedSkillIds: [], featured: false,
  },
  {
    id: 'building-studyforge', badgeName: 'Creator Badge', title: 'Building StudyForge', category: 'Software Development',
    shortDescription: studyForge.tagline,
    fullDescription: 'I built StudyForge to help students ask questions about their PDFs and practise recalling what they read.',
    date: null, status: 'Project built', organization: null,
    accentColor: '#f69784', badgeIcon: 'book', verificationUrl: studyForge.githubUrl, verificationLabel: 'View source code',
    relatedProjectIds: [studyForge.id], relatedSkillIds: ['rag'], featured: false,
  },
  {
    id: 'hinweis-acceptance', badgeName: 'Research Badge', title: 'Research Paper Acceptance', category: 'Research',
    shortDescription: 'Paper accepted for a Hinweis conference.',
    fullDescription: 'My research paper was accepted for a Hinweis conference.',
    date: null, status: 'Paper accepted', organization: 'Hinweis',
    accentColor: '#bc9df5', badgeIcon: 'document', verificationUrl: null,
    relatedProjectIds: [], relatedSkillIds: [], featured: false,
  },
  {
    id: 'tcs-digital', badgeName: 'Digital Badge', title: 'TCS Digital Selection', category: 'Career Milestone',
    shortDescription: 'Selected for a TCS Digital offer.',
    fullDescription: 'I received an offer through TCS Digital.',
    date: null, status: 'Offer received', organization: 'Tata Consultancy Services',
    accentColor: '#5acbff', badgeIcon: 'lightning', verificationUrl: null,
    relatedProjectIds: [], relatedSkillIds: [], featured: false,
  },
  {
    id: 'academic-excellence', badgeName: 'Engineering Badge', title: 'Academic Excellence', category: 'Academic Achievement',
    shortDescription: 'A 9.48/10 CGPA in Computer Engineering.',
    fullDescription: 'I am pursuing my Bachelor of Technology in Computer Engineering.',
    date: null, status: 'Pursuing Engineering', organization: null,
    institution: 'JSPM RSCOE, Pune', cgpa: '9.48/10', graduationYear: profile.graduation,
    accentColor: '#eed080', badgeIcon: 'graduation', verificationUrl: profile.resume, verificationLabel: 'View résumé',
    relatedProjectIds: [], relatedSkillIds: [], featured: false,
  },
  {
    id: 'capgemini-exceller', badgeName: 'Capgemini Badge', title: 'dev<commit> Cohort Selection', category: 'Career Milestone',
    shortDescription: 'Selected for the dev<commit> cohort.',
    fullDescription: 'I accepted the Letter of Intent for Capgemini’s dev<commit> cohort.',
    date: null, status: 'Selected — Letter of Intent Accepted', organization: 'Capgemini Technology Services India Limited',
    accentColor: '#63c4f2', badgeIcon: 'commit', verificationUrl: null,
    relatedProjectIds: [], relatedSkillIds: [], featured: false,
  },
]
