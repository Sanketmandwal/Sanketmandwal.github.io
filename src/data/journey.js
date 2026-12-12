import { achievements } from './achievements'
import { projects } from './projects'
import { skills } from './skills'
import { profile } from './profile'

function badgeMilestone(id, description) {
  const badge = achievements.find(item => item.id === id)
  return { id, title: badge.title, description: description ?? badge.shortDescription, status: 'Completed',
    date: badge.date, links: [{ type: 'badge', id, label: badge.badgeName }] }
}

function projectMilestone(project) {
  return { id: project.id, title: project.name, description: project.shortDescription, status: 'Completed',
    links: [{ type: 'project', id: project.id, label: 'Project entry' }] }
}

const algorithms = badgeMilestone('competitive-programming')
const learning = skills.find(s => s.id === 'ai-agents')

// Only dated events carry a timestamp. The undated completed milestones follow the narrative order.
export const journey = [
  ...['studyforge', 'curaslot'].map(id => projectMilestone(projects.find(p => p.id === id))),
  { ...algorithms, links: [...algorithms.links, { type: 'skill', id: 'dsa', label: 'Algorithm skills' }] },
  ...achievements.flatMap(badge => (badge.events ?? []).map(event => ({
    id: event.id, title: event.title, date: event.year, status: 'Completed',
    description: [event.result, event.description].filter(Boolean).join(' \u2014 '),
    links: [{ type: 'badge', id: badge.id, label: badge.badgeName }],
  }))),
  badgeMilestone('sipnet-docs', 'My SIPNET nitrogen-cycle documentation update was merged in PR #342.'),
  badgeMilestone('hinweis-acceptance'),
  badgeMilestone('tcs-digital'),
  badgeMilestone('capgemini-exceller', 'I accepted the Letter of Intent for the Capgemini cohort.'),
  { id: 'pokefolio', title: 'Building PokéFolio', description: 'I’m developing this portfolio and exploring AI agents.', status: 'Current',
    links: [{ type: 'skill', id: learning.id, label: learning.name }] },
  { id: 'graduation', title: 'Engineering graduation', description: 'Expected completion of my Computer Engineering degree.',
    status: 'Upcoming', date: profile.graduation, links: [] },
]
