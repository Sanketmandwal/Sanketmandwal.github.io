import { achievements } from './achievements'
import { pokemonTeam } from './pokemonTeam'
import { projects } from './projects'
import { skills } from './skills'

const count = achievements.length
export const rotomDialogues = {
  home: 'Want to know more about my trainer?',
  about: `${pokemonTeam.find(p => p.isSignaturePartner).name} is my trainer's signature partner!`,
  projects: `Have you checked out ${projects.find(p => p.id === 'studyforge').name} yet?`,
  skills: `${skills.find(s => s.favouriteLanguage).name} is my trainer's favourite programming language!`,
  achievements: `${count === 7 ? 'Seven' : count} badges earned and counting!`,
  journey: 'Look how far my trainer has evolved!',
  contact: 'Want to get in touch with my trainer?',
  general: 'Bzzt! Ask me anything about my trainer!',
  drag: ["Whoa! Where are we going?!", "Bzzzt! I'm a Pokedex, not a Poke Ball!", 'Hey! That tickles!', 'Careful with my circuits!', 'I can fly on my own, you know!'],
  release: ['Bzzt! That was fun!', 'All systems operational!', 'Ready for another adventure!'],
  cursor: ["Hey! Where are you going?", "Bzzt! Don't forget about me!", "Want to know more about my trainer?", "Come on, let's explore!"],
  rare: ['Rotom Dex reporting for duty!', 'Even an AI needs a little adventure.', 'Have you discovered all the Pokemon on this website?'],
  friendship: 'Bzzt! Friendship level increased!',
}

export const roaming = { minPause: 100, maxPause: 450, cooldown: 2400, bubble: 4000, dragThreshold: 7 }
