import { profile } from './profile'
import { projects } from './projects'

const studyForge = projects.find(project => project.id === 'studyforge')

// Career selections and the research acceptance were confirmed by the trainer.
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
    id: 'competitive-programming', badgeName: 'Algorithm Badge', title: 'Competitive Programming', category: 'Problem Solving',
    shortDescription: '1,000+ algorithm problems solved.',
    fullDescription: 'I solved over 1,000 data structures and algorithms problems across LeetCode, Codeforces, and CodeChef. I reached Pupil on Codeforces, earned a 3-star rating on CodeChef, and placed AIR 1294 in the ICPC Asia Preliminary Contest.',
    date: null, status: 'Milestone reached', organization: null,
    accentColor: '#f3ca66', badgeIcon: 'algorithm', verificationUrl: profile.resume, verificationLabel: 'View résumé',
    relatedProjectIds: [], relatedSkillIds: ['dsa'], featured: false,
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
