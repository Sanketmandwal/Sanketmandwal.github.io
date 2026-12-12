import infernape from '../assets/PokemonSprites/infernape.gif'
import greninja from '../assets/PokemonSprites/greninja-ash.gif'
import lucario from '../assets/PokemonSprites/Megalucario.webp'
import kyurem from '../assets/PokemonSprites/kyurem-black.webp'
import serperior from '../assets/PokemonSprites/serperior.webp'
import ceruledge from '../assets/PokemonSprites/ceruledge.webp'
import infernapeStill from '../assets/party-stills/infernape.png'
import greninjaStill from '../assets/intro-stills/greninja-ash.png'
import lucarioStill from '../assets/party-stills/Megalucario.png'
import kyuremStill from '../assets/party-stills/kyurem-black.png'
import serperiorStill from '../assets/party-stills/serperior.png'
import ceruledgeStill from '../assets/party-stills/ceruledge.png'

export const typeColors = {
  Fire: '#f49a73', Fighting: '#ee97a3', Water: '#77bdf2', Dark: '#b1a8c6',
  Steel: '#bacad4', Dragon: '#ba9ff0', Ice: '#8dd9df', Grass: '#82d0ab', Ghost: '#bc9cdd',
}

export const pokemonTeam = [
  { id: 'infernape', name: 'Infernape', sprite: infernape, stillSprite: infernapeStill,
    types: ['Fire', 'Fighting'], role: 'Drive & Execution', dialogue: 'Keep the momentum going!',
    accentColor: typeColors.Fire, isSignaturePartner: false },
  { id: 'ash-greninja', name: 'Ash-Greninja', sprite: greninja, stillSprite: greninjaStill,
    types: ['Water', 'Dark'], role: 'Speed & Adaptability', dialogue: 'Move fast. Adapt faster.',
    accentColor: typeColors.Water, isSignaturePartner: false },
  { id: 'mega-lucario', name: 'Mega Lucario', sprite: lucario, stillSprite: lucarioStill,
    types: ['Fighting', 'Steel'], role: 'Discipline & Focus', dialogue: 'Strength comes from discipline.',
    accentColor: '#38bdf8', isSignaturePartner: true,
    secretDialogue: 'Aura synchronization complete. A true trainer never stops evolving.' },
  { id: 'kyurem', name: 'Kyurem', sprite: kyurem, stillSprite: kyuremStill, spriteDescription: 'Black Kyurem',
    types: ['Dragon', 'Ice'], role: 'Power & Strategy', dialogue: 'True power needs control.',
    accentColor: typeColors.Dragon, isSignaturePartner: false },
  { id: 'serperior', name: 'Serperior', sprite: serperior, stillSprite: serperiorStill,
    types: ['Grass'], role: 'Composure & Precision', dialogue: 'Precision wins battles.',
    accentColor: typeColors.Grass, isSignaturePartner: false },
  { id: 'ceruledge', name: 'Ceruledge', sprite: ceruledge, stillSprite: ceruledgeStill,
    types: ['Fire', 'Ghost'], role: 'Creativity & Innovation', dialogue: 'Sharp minds strike first.',
    accentColor: typeColors.Ghost, isSignaturePartner: false },
]
