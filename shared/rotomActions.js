export const sections = {
  home: 'Home', about: 'Trainer Profile', projects: 'Project Pokédex', skills: 'Developer Move Set',
  achievements: 'Gym Badges', journey: 'Academic Evolution', 'party-heading': 'Trainer Party', contact: 'Contact',
}
export const entryRoutes = {
  open_project: { group: 'projects', section: 'projects', param: 'project' },
  open_skill: { group: 'skills', section: 'skills', param: 'skill' },
  open_achievement: { group: 'achievements', section: 'achievements', param: 'badge' },
  open_education_stage: { group: 'education', section: 'journey', param: 'education' },
}

// Construct labels and locations locally on both sides of the API boundary.
export function resolveAction(type, targetId, records) {
  if (typeof targetId !== 'string') return null
  if (type === 'view_resume' && targetId === 'resume') return { type, targetId, label: 'View résumé' }
  if (type === 'navigate_to_section' && Object.hasOwn(sections, targetId)) {
    return { type, targetId, label: 'View ' + sections[targetId] }
  }
  if (!Object.hasOwn(entryRoutes, type)) return null
  const record = records[entryRoutes[type].group].find(item => item.id === targetId)
  if (!record) return null
  return { type, targetId, label: (record.name ? 'Explore ' : 'View ') + (record.name ?? record.badgeName ?? record.qualification) }
}
