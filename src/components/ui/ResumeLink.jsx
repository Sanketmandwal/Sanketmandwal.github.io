import { FileText } from 'lucide-react'
import { profile } from '../../data/profile'

export default function ResumeLink({ children }) {
  const content = <><FileText size={16} />{children}</>
  return profile.resume ? <a className="folio-resume" href={profile.resume}>{content}</a>
    : <button type="button" className="folio-resume" disabled title="Résumé file unavailable">{content}<small>Pending</small></button>
}
