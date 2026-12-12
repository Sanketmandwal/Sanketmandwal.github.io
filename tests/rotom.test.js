import test from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'vite'
import { resolveAction } from '../shared/rotomActions.js'
import { suggestedQuestions } from '../src/data/rotomConfig.js'

// Load the same asset-backed records as the app without a browser or HTTP listener.
const vite = await createServer({ configFile: false, server: { middlewareMode: true, hmr: false },
  appType: 'custom', optimizeDeps: { noDiscovery: true } })
async function load() {
  try {
    const { searchPortfolio } = await vite.ssrLoadModule('/src/services/rotomService.js')
    const records = {}
    for (const key of ['skills', 'projects', 'achievements', 'education', 'pokemonTeam', 'profile', 'journey']) {
      records[key] = (await vite.ssrLoadModule('/src/data/' + key + '.js'))[key]
    }
    return { searchPortfolio, records }
  } finally { await vite.close() }
}
const { searchPortfolio: search, records } = await load()

test('eight immediate quick actions have validated destinations', () => {
  const targets = ['about','projects','skills','achievements','journey','party-heading','resume','contact']
  assert.deepEqual(suggestedQuestions.map(q => search(q).suggestedActions[0]?.targetId), targets)
})
for (const [key, type, field] of [
  ['projects','open_project','name'], ['education','open_education_stage','qualification'],
  ['achievements','open_achievement','badgeName'], ['skills','open_skill','name'],
]) {
  test('find all ' + key + ' by exact name', () => {
    for (const item of records[key]) {
      const result = search(item[field])
      assert.deepEqual(result.suggestedActions[0], resolveAction(type, item.id, records), item[field])
      assert.ok(result.source)
    }
  })
}
test('project details and contextual follow-ups', () => {
  const first = search('Explain Study Forge to me')
  const p = records.projects.find(item => item.id === first.projectId)
  assert.ok(first.message.includes(p.shortDescription))
  assert.ok(search('What about its architecture?', first.projectId).message.includes(p.architecture))
  assert.ok(search('What was it built with?', first.projectId).message.includes(p.technologies.join(', ')))
  for (const feature of p.features) assert.ok(search('StudyForge features').message.includes(feature))
  assert.equal(search('Compare StudyForge and CuraSlot').suggestedActions.length, 2)
  assert.equal(search('Which projects use MongoDB?').suggestedActions.length, 2)
})
test('public contact details and resume', () => {
  for (const link of Object.values(records.profile.links).filter(Boolean))
    assert.ok(search('What is his email address?').message.includes(link.replace('mailto:', '')))
  assert.equal(search('Show me his résumé').suggestedActions[0].type, 'view_resume')
})
test('party members and signature', () => {
  for (const p of records.pokemonTeam) assert.ok(search(p.name).message.includes(p.role))
  assert.ok(search('signature Pokémon').message.includes(records.pokemonTeam.find(p => p.isSignaturePartner).name))
})
test('academic and career facts', () => {
  for (const [q, id] of [['SSC marks','ssc'],['12th result','hsc'],['his CGPA','engineering']])
    assert.ok(search(q).message.includes(records.education.find(e => e.id === id).result))
  assert.ok(search('When does he graduate?').message.includes(records.profile.graduation))
  assert.match(search('Capgemini').message, /Letter of Intent/)
  assert.match(search('SIPNET').message, /342/)
  assert.match(search('developer timeline').message, /Building Pok/)
})
test('aliases and exact word boundaries', () => {
  for (const [q, id] of [['favourite programming language','cpp'],['C plus plus','cpp'],['JavaScript','javascript'],['MySQL','mysql'],['OS','os'],['ReactJS','react']])
    assert.equal(search(q).suggestedActions[0].targetId, id)
})
test('unknown facts offer safe topics and cannot inject navigation', () => {
  for (const q of ['trainer salary', 'weather today', 'StudyForge monthly users', 'Sanket’s favourite movie']) {
    const result = search(q)
    assert.equal(result.source, undefined)
    assert.deepEqual(result.suggestedActions.map(a => a.targetId), ['projects','skills'])
  }
  for (const type of ['open_project', 'navigate_to_section', 'view_resume', 'constructor'])
    assert.equal(resolveAction(type, 'https://other.example', records), null)
})

test('networking fundamentals include all topics and a reduced-motion partner', () => {
  const skill = records.skills.find(s => s.id === 'computer-networks')
  assert.equal(skill.category, 'Fundamentals')
  assert.deepEqual(skill.relatedConcepts, ['OSI Model', 'TCP/IP', 'HTTP/HTTPS', 'DNS', 'Routing', 'Subnetting'])
  assert.ok(skill.partner.src && skill.partner.still)
  assert.deepEqual(skill.relatedProjectIds, [])
})

test('nine ordered badges preserve the original IDs and isolate contest results', () => {
  assert.deepEqual(records.achievements.map(b => b.id), [
    'sipnet-docs', 'competitive-programming', 'icpc-asia', 'hackathons', 'building-studyforge',
    'hinweis-acceptance', 'tcs-digital', 'academic-excellence', 'capgemini-exceller',
  ])
  assert.equal(new Set(records.achievements.map(b => b.badgeIcon)).size, 9)
  assert.doesNotMatch(search('Algorithm Badge').message, /ICPC|1294/)
})

test('year-only event milestones link to their badges', () => {
  const events = records.journey.filter(e => e.date === '2025')
  assert.deepEqual(events.map(e => [e.title, e.links[0].id]), [
    ['ICPC Asia Preliminary Contest', 'icpc-asia'],
    ['TechNeeti Hackathon', 'hackathons'],
    ['COEP Mindspark Hackathon', 'hackathons'],
  ])
  assert.match(events[0].description, /AIR 1294/)
  assert.match(events[1].description, /Winner.*AI-powered Emotional Analysis System/)
  assert.match(events[2].description, /Finalist/)
})

test('Rotom answers the new questions with validated actions', () => {
  for (const [question, expected, id] of [
    ['Does he know Computer Networks?', /TCP\/IP/, 'computer-networks'],
    ['How many DSA problems has he solved?', /1000\+ DSA problems/, 'competitive-programming'],
    ['What is his Codeforces rating?', /Pupil rating on Codeforces/, 'competitive-programming'],
    ['What is his CodeChef rating?', /3-Star rating on CodeChef/, 'competitive-programming'],
    ['What is his ICPC rank?', /AIR 1294.*ICPC Asia Preliminary Contest 2025/, 'icpc-asia'],
    ['Has he won any hackathons?', /TechNeeti Hackathon 2025 Winner/, 'hackathons'],
    ['Tell me about TechNeeti.', /AI-powered Emotional Analysis System/, 'hackathons'],
    ['Tell me about COEP Mindspark.', /COEP Mindspark Hackathon 2025 Finalist/, 'hackathons'],
  ]) {
    const answer = search(question)
    assert.match(answer.message, expected)
    const type = id === 'computer-networks' ? 'open_skill' : 'open_achievement'
    assert.deepEqual(answer.suggestedActions, [resolveAction(type, id, records)])
  }
})
