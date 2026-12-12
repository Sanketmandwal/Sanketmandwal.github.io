import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { skills, skillCategories } from '../data/skills'
import { achievements } from '../data/achievements'
import { education } from '../data/education'
import { journey } from '../data/journey'
import { pokemonTeam } from '../data/pokemonTeam'
import { resolveAction, sections } from '../../shared/rotomActions'

const records = { projects, skills, achievements, education }
const normalize = text => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
  .replace(/c\+\+|c plus plus/g, 'cpp').replace(/['’]s\b/g, '').replace(/[^a-z0-9]+/g, ' ').trim()
const names = items => items.map(item => item.name).join(', ')
const action = (type, id) => resolveAction(type, id, records)
const section = id => action('navigate_to_section', id)
function reply(source, message, ...actions) {
  return { source: sections[source], message, suggestedActions: actions.filter(Boolean) }
}

const badgeAliases = {
  'competitive-programming': ['codeforces', 'codechef', 'problems solved', 'dsa problems', 'coding contests', 'problems has he solved'],
  'icpc-asia': ['icpc', 'asia preliminary'],
  hackathons: ['hackathon', 'innovation', 'techneeti', 'tech neeti', 'mindspark', 'mind spark', 'coep', 'emotional analysis'],
  'sipnet-docs': ['sipnet', 'open source', 'pr 342'],
  'hinweis-acceptance': ['hinweis', 'research', 'paper'],
  'tcs-digital': ['tcs'],
  'capgemini-exceller': ['capgemini', 'dev commit', 'exceller'],
}
const skillAliases = {
  'computer-networks': ['computer networking', 'computer network', 'networking', 'cn', 'osi model', 'tcp ip', 'subnetting'],
  javascript: ['js'], node: ['nodejs'], react: ['reactjs'], docs: ['markdown', 'mkdocs'],
  dsa: ['data structures', 'data structures and algorithms'], oop: ['oops'], rest: ['rest api'],
}

function projectReply(matches, query) {
  const architecture = /\b(architecture|design|architected|structure|architectural|how .*work|system design)\b/.test(query)
  const features = /\b(features?|capabilities|functionality|functions?|can .*do)\b/.test(query)
  const stack = /\b(tech|stack|tools|technologies|technology|libraries|frameworks|built with|uses?)\b/.test(query)
  const message = matches.map(p => [
    p.name,
    architecture && p.architecture,
    features && p.features.map(text => '• ' + text).join('\n'),
    stack && p.technologies.join(', '),
    !architecture && !features && !stack && p.shortDescription,
  ].filter(Boolean).join('\n')).join('\n\n')
  return {
    ...reply('projects', message, ...matches.map(p => action('open_project', p.id))),
    projectId: matches.length === 1 ? matches[0].id : undefined,
  }
}

function unknown() {
  return reply(null, "Bzzt! I don’t have that information in my Pokédex. Want to explore my trainer’s projects or skills instead?",
    section('projects'), section('skills'))
}

export function searchPortfolio(input, previousProject) {
  const q = normalize(input)
  // Whole phrases keep Java separate from JavaScript and SQL from MySQL.
  const has = phrase => (' ' + q + ' ').includes(' ' + normalize(phrase) + ' ')
  const any = phrases => phrases.some(has)
  const requestedFact = q.replace(/\bemail address\b/g, 'email')
  if (!q || /\b(salary|ctc|compensation|phone|address|birthday|age|revenue|downloads|monthly|users count|how many users|active users|birth date|personal number|password|rank in college)\b/.test(requestedFact)) return unknown()
  if (any(['resume', 'cv', 'curriculum vitae']) && profile.resume)
    return reply('about', 'Here’s my trainer’s résumé!', action('view_resume', 'resume'))
  if (any(['contact', 'get in touch', 'reach', 'connect', 'email', 'e mail', 'mail', 'linkedin', 'github profile', 'leetcode profile']) || ['github','leetcode'].includes(q)) {
    const channels = Object.entries(profile.links).filter(([, link]) => link)
    return reply('contact', channels.map(([name, link]) => name + ' · ' + link.replace(/^mailto:/, '')).join('\n'), section('contact'))
  }

  const badge = achievements.find(b => any([b.badgeName, b.id, b.title, ...(badgeAliases[b.id] ?? [])]))
    ?? (has('leetcode') && any(['solved','problems','rating']) && achievements.find(b => b.id === 'competitive-programming'))
  if (badge) return reply('achievements', [badge.title, !badge.events && badge.status, badge.fullDescription, !badge.events && badge.date].filter(Boolean).join('\n'),
    action('open_achievement', badge.id))
  if (any(['badges', 'achievements', 'awards', 'milestones', 'offers', 'selections'])) {
    const list = achievements.filter(b => !any(['offers','selections']) || b.category === 'Career Milestone')
    return reply('achievements', list.map(b => b.badgeName + ' · ' + (b.title === b.badgeName ? b.shortDescription : b.title)).join('\n'), section('achievements'))
  }

  const stage = education.find(e => (e.id !== 'engineering' && has(e.id)) || has(e.qualification) || has(e.institution) || (e.id === 'ssc' && any(['10th','class 10','tenth'])) ||
    (e.id === 'hsc' && any(['12th','class 12','twelfth'])) ||
    (e.expectedGraduation && any(['cgpa','gpa','degree','college','jspm','rscoe','graduate','graduation','btech','b tech','engineering degree'])))
  if (stage) return reply('journey', [
    stage.qualification, stage.institution, stage.resultLabel + ' · ' + stage.result,
    stage.expectedGraduation && 'Expected graduation · ' + stage.expectedGraduation,
  ].filter(Boolean).join('\n'), action('open_education_stage', stage.id))
  if (any(['education', 'academic', 'academics', 'school', 'results', 'marks', 'qualifications']))
    return reply('journey', education.map(e => e.resultLabel + ' · ' + e.result).join('\n'), section('journey'))
  if (any(['journey','timeline','evolution','pokefolio','currently building']))
    return reply('journey', journey.map(e => e.title + ' · ' + e.status).join('\n'), section('journey'))

  const member = pokemonTeam.find(p => has(p.name) || has(p.name.split(/[- ]/).at(-1)))
    ?? (any(['signature','partner','ace']) && pokemonTeam.find(p => p.isSignaturePartner))
  if (member) return reply('party-heading', [member.name, member.isSignaturePartner && 'Signature partner',
    member.types.join(' / '), member.role].filter(Boolean).join('\n'), section('party-heading'))
  if (any(['team','party','pokemon','companions'])) return reply('party-heading', names(pokemonTeam), section('party-heading'))

  const matches = projects.filter(p => has(p.name) || has(p.name.replace(/([a-z])([A-Z])/g, '$1 $2')) ||
    (p.id === 'studyforge' && any(['pdf','flashcards'])) || (p.id === 'curaslot' && any(['doctor','appointment booking'])))
  if (matches.length) return projectReply(matches, q)
  const previous = projects.find(p => p.id === previousProject)
  if (previous && !any(['projects', 'skills']) && any(['features','architecture','technologies','stack','how does it work','open it','built with','capabilities']))
    return projectReply([previous], q)
  if (any(['projects','project','pokedex','apps','built','portfolio work'])) {
    const filtered = projects.filter(p => p.technologies.some(t => has(t)))
    if (filtered.length) return projectReply(filtered, q)
    if (skills.some(s => has(s.name))) return unknown()
    return reply('projects', projects.map(p => p.name + ' · ' + p.tagline).join('\n'), section('projects'))
  }

  const preferred = any(['favorite','favourite','preferred']) && any(['language','programming','coding'])
  const skill = preferred ? skills.find(s => s.favouriteLanguage) :
    skills.find(s => has(s.name)) ?? skills.find(s => has(s.id)) ?? skills.find(s => any(skillAliases[s.id] ?? []))
  if (skill) return reply('skills', [skill.name, skill.learningStatus, skill.description].join('\n'), action('open_skill', skill.id))
  const category = Object.keys(skillCategories).find(key => has(key) || has(skillCategories[key].name))
  if (category || any(['skills','technologies','tech stack','move set','toolkit','coding languages'])) {
    const groups = category ? [category] : Object.keys(skillCategories)
    return reply('skills', groups.map(key => key + ' · ' + names(skills.filter(s => s.category === key))).join('\n'), section('skills'))
  }
  if (any(['about my trainer','about the trainer','about him','about sanket','who is sanket','who is he','who is your trainer','background','bio','profile','interests','philosophy','location','where is he from','based']) || ['trainer','sanket'].includes(q))
    return reply('about', [profile.name, profile.trainer.role + ' · ' + profile.region, profile.about.introduction[0],
      profile.about.interests.join(', '), profile.about.philosophy].join('\n'), section('about'))
  return unknown()
}
