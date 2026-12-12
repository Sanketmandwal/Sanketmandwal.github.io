import snivy from '../assets/PokemonSprites/snivy.webp'
import servine from '../assets/PokemonSprites/servine.webp'
import serperior from '../assets/PokemonSprites/serperior.webp'
import snivyStill from '../assets/skill-stills/snivy.png'
import servineStill from '../assets/journey-stills/servine.png'
import serperiorStill from '../assets/party-stills/serperior.png'
import { achievements } from './achievements'

const engineering = achievements.find(badge => badge.id === 'academic-excellence')

export const education = [
  { id: 'ssc', stage: 'The Beginning', pokemon: 'Snivy', sprite: snivy, still: snivyStill,
    qualification: 'Secondary School Certificate (10th / SSC)', label: 'Secondary school',
    institution: 'Little Birds English Medium High School', location: 'Darwha, Yavatmal, Maharashtra',
    resultLabel: 'SSC result', result: '95.20%', status: 'Completed',
    description: 'Where my academic adventure began.' },
  { id: 'hsc', stage: 'The Growth', pokemon: 'Servine', sprite: servine, still: servineStill,
    qualification: 'Higher Secondary Certificate (12th / HSC)', label: 'Higher secondary',
    institution: 'Mungasaji Maharaj Junior College', parentInstitution: 'Mungasaji Maharaj Mahavidyalaya',
    location: 'Darwha, Yavatmal, Maharashtra', website: 'https://www.mmmdarwha.ac.in/',
    resultLabel: 'HSC result', result: '74.83%', status: 'Completed',
    description: 'Building the foundation for my next evolution.' },
  { id: 'engineering', stage: 'The Evolution', pokemon: 'Serperior', sprite: serperior, still: serperiorStill,
    qualification: 'Bachelor of Technology in Computer Engineering', label: 'Engineering',
    institution: "JSPM's Rajarshi Shahu College of Engineering", location: 'Tathawade, Pune, Maharashtra',
    website: 'https://www.jspmrscoe.edu.in/', startYear: '2023', expectedGraduation: engineering.graduationYear,
    resultLabel: 'Current CGPA', result: engineering.cgpa, status: 'Pursuing',
    description: 'Transforming knowledge into meaningful software.' },
]
