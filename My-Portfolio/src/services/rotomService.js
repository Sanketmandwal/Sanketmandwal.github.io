import { projects } from '../data/projects'
import { skills } from '../data/skills'
import { achievements } from '../data/achievements'
import { education } from '../data/education'
import { pokemonTeam } from '../data/pokemonTeam'
import { profile } from '../data/profile'

function reply(message, source, action) {
  return { message, sources: source ? [source] : [], suggestedActions: action ? [action] : [], error: null }
}

function previewReply(question) {
  const text = question.normalize('NFKC').toLowerCase()
  const project = projects.find(p => text.includes(p.name.toLowerCase()))
  if (project) return reply(`${project.name}: ${project.shortDescription} Its stack includes ${project.technologies.slice(0, 4).join(', ')}.`,
    'Project Pokédex', { label: `View ${project.name}`, section: 'projects', projectId: project.id })
  if (/contact|reach|email|github|résumé|resume/.test(text)) return reply(
    `You can find Sanket on GitHub at ${profile.links.GitHub}. His résumé also lists his contact details.`, 'Trainer profile',
    { label: 'View résumé', resource: 'resume' })
  if (/skill|language|stack|technolog/.test(text)) {
    const languages = skills.filter(s => s.category === 'Languages').map(s => s.name)
    return reply(`His languages include ${languages.join(', ')}. ${skills.find(s => s.favouriteLanguage).name} is his favourite. He uses React, Express, and MongoDB in StudyForge and CuraSlot.`,
      'Developer Move Set', { label: 'Explore skills', section: 'skills' })
  }
  if (/achiev|badge|milestone|award/.test(text)) return reply(
    `His ${achievements.length} badges cover milestones including a merged SIPNET documentation contribution, competitive programming, research paper acceptance, and building StudyForge.`,
    'Gym Badges', { label: 'See badges', section: 'achievements' })
  if (/academ|educat|graduat|degree|college/.test(text)) {
    const stage = education.find(s => s.status === 'Pursuing')
    return reply(`Sanket is pursuing a ${stage.qualification} at ${stage.institution}. His current CGPA is ${stage.result}, with graduation expected in ${stage.expectedGraduation}.`,
      'Evolution Journey', { label: 'Explore education', section: 'journey' })
  }
  if (/pok[eé]mon|signature|partner|team/.test(text)) return reply(
    `${pokemonTeam.find(p => p.isSignaturePartner).name} is Sanket’s signature partner. His personal party is ${pokemonTeam.map(p => p.name).join(', ')}.`,
    'Trainer party', { label: 'Meet the team', section: 'party-heading' })
  if (/project|built/.test(text)) return reply(`The Project Pokédex features ${projects.map(p => p.name).join(' and ')}. Ask about either project to hear how it works.`,
    'Project Pokédex', { label: 'Explore projects', section: 'projects' })
  return reply('This preview has preset answers about Sanket’s projects, skills, badges, education, Pokémon team, and contact details. Try asking about one of those topics.')
}

// Local preview adapter. A backend adapter can implement this same async
// contract without changing the conversation components.
export async function sendRotomQuestion(question, { signal }) {
  signal.throwIfAborted()
  await new Promise((resolve, reject) => {
    const abort = () => { clearTimeout(timer); reject(signal.reason) }
    const timer = setTimeout(() => { signal.removeEventListener('abort', abort); resolve() }, 450)
    signal.addEventListener('abort', abort, { once: true })
  })
  signal.throwIfAborted()
  return previewReply(question)
}
