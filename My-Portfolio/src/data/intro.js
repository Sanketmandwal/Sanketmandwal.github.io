import { profile as trainerProfile } from './profile'
import eevee from '../assets/PokemonSprites/eevee.gif'
import greninja from '../assets/PokemonSprites/greninja-ash.gif'
import guide from '../assets/PokemonSprites/N.webp'
import trainer from '../assets/PokemonSprites/red.webp'
import rayquaza from '../assets/PokemonSprites/rayquaza-mega.gif'
import charizard from '../assets/PokemonSprites/charizard.gif'
import zoroark from '../assets/PokemonSprites/zoroark.gif'

function sprite(name, src, file) {
  return { name, src, still: new URL(`../assets/intro-stills/${file}.png`, import.meta.url).href }
}

export const sprites = {
  zoroark: sprite('Zoroark', zoroark, 'zoroark'),
  eevee: sprite('Eevee', eevee, 'eevee'),
  greninja: sprite('Ash-Greninja', greninja, 'greninja-ash'),
  guide: sprite('N', guide, 'N'),
  trainer: sprite('Red', trainer, 'red'),
  rayquaza: sprite('Mega Rayquaza', rayquaza, 'rayquaza-mega'),
  charizard: sprite('Charizard', charizard, 'charizard'),
}

export const scenes = [
  { label: 'Title screen', sprites: ['eevee', 'greninja'] },
  { label: 'Welcome', sprites: ['guide', 'eevee', 'greninja'], lines: [
    'Hello there! Welcome to PokéFolio.',
    'This is a world where code meets adventure. Every great developer has a journey, and every challenge is an opportunity to evolve.',
    'Allow me to introduce the developer behind this world.',
  ] },
  { label: 'Trainer reveal', sprites: ['trainer'], lines: [
    'Meet Sanket Mandwal, a developer driven by curiosity, creativity, and the desire to build meaningful software.',
    'Explore his projects, discover his skills, and follow his journey as he continues to evolve.',
  ] },
  { label: 'Begin the adventure', sprites: ['rayquaza', 'charizard'] },
]

export const profile = [
  ['Class', 'Software Engineer'],
  ['Region', trainerProfile.region],
  ['Graduation', trainerProfile.graduation],
  ['Specialties', 'Software Development and Problem Solving'],
]
