import { BrainCircuit, CodeXml, GitFork, Layers, Network } from 'lucide-react'
import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import TrainerCard from '../pokemon/TrainerCard'
import PokemonParty from '../pokemon/PokemonParty'
import { profile } from '../../data/profile'
import './trainer-profile.css'

const icons = {
  'Software Engineering': CodeXml,
  'Data Structures and Algorithms': Network,
  'Full-Stack Development': Layers,
  'Artificial Intelligence': BrainCircuit,
  'Open Source': GitFork,
}

export default function TrainerProfile() {
  return <section id="about" tabIndex={-1} className="trainer-profile" aria-labelledby="about-heading">
    <Container>
      <p className="profile-eyebrow">01 / KNOW YOUR TRAINER</p>
      <SectionHeading id="about-heading" description="The developer behind the adventure.">Trainer Profile</SectionHeading>
      <div className="profile-columns">
        <TrainerCard />
        <div className="profile-story">
          <h3>More than just a trainer.</h3>
          {profile.about.introduction.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          <h4>Developer interests</h4>
          <ul className="interest-tags">{profile.about.interests.map(interest => {
            const Icon = icons[interest] ?? CodeXml
            return <li key={interest}><Icon size={15} aria-hidden="true" />{interest}</li>
          })}</ul>
          <blockquote>{profile.about.philosophy}</blockquote>
        </div>
      </div>
      <PokemonParty />
    </Container>
  </section>
}
