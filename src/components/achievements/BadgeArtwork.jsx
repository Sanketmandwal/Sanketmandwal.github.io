import { useId } from 'react'

const outlines = {
  lightning: 'M50 5 87 24 91 67 53 95 12 73 9 31Z',
  graduation: 'M50 5 76 13 89 29 86 61 70 80 50 95 30 80 14 61 11 29 24 13Z',
  commit: 'M24 9H74L91 26V64L76 80H62L50 94 38 80H24L9 64V26Z',
  document: 'M50 3 93 42 89 58 50 97 11 58 7 42Z',
  branch: 'M50 5 88 18 85 55Q83 76 50 95Q17 76 15 55L12 18Z',
  algorithm: 'M50 3 63 30 94 35 72 58 77 90 50 76 22 90 27 58 5 35 37 30Z',
  trophy: 'M50 4 62 10 76 9 82 22 94 30 91 45 96 57 85 68 81 82 66 84 50 96 34 84 19 82 15 68 4 57 9 45 6 30 18 22 24 9 38 10Z',
  energy: 'M55 3 63 25 86 13 81 38 96 48 76 66 78 84 55 79 42 97 33 77 11 84 19 60 4 49 24 33 24 14 43 22Z',
  book: 'M32 6 68 6 92 30 92 68 69 91 31 91 8 68 8 30Z',
}

function Mark({ icon }) {
  switch (icon) {
    case 'lightning': return <path d="M57 21 31 54h17l-7 24 29-38H52Z" fill="currentColor" strokeWidth="2" />
    case 'graduation': return <><path d="m23 42 27-13 27 13-27 13Z" /><path d="M33 49v12q17 14 34 0V49m8-5v17m-2 4h4" /></>
    case 'commit': return <><path d="m36 36-12 13 12 13m28-26 12 13-12 13M50 31v12m0 12v12" /><circle cx="50" cy="49" r="6" /></>
    case 'document': return <><path d="M34 28h23l10 11v32H34ZM56 29v12h10M41 49h18m-18 8h13" /><path d="m47 64 5 4 8-8" /></>
    case 'branch': return <><path d="M39 69V33m0 25c0-13 23-8 23-24" />{[[39,30],[62,30],[39,71]].map(([x,y]) => <circle key={x+'-'+y} cx={x} cy={y} r="5" fill="#17272d" />)}</>
    case 'algorithm': return <><path d="m50 34-13 19m13-19 13 19M38 56h24" /><path d="m50 26 6 6-6 6-6-6ZM35 49l6 6-6 6-6-6Zm30 0 6 6-6 6-6-6Z" fill="currentColor" strokeWidth="2" /></>
    case 'trophy': return <>
      <path d="M36 34H24q0 17 17 18m23-18h12q0 17-17 18M50 59v9m-12 4h24M44 68h12" />
      <path d="M34 28h32l-3 17q-2 11-13 14-11-3-13-14Z" fill="currentColor" strokeWidth="2" />
      <path d="m50 33 2 6 7 1-5 4 1 7-5-4-5 4 1-7-5-4 7-1Z" fill="#69431c" stroke="none" />
      <path d="M34 28h32" stroke="#fff0c4" />
    </>
    case 'energy': return <>
      <path d="M49 72Q23 68 31 40l9 7q-2-14 13-24-1 13 9 19l6-8q12 30-19 38Z" fill="#bb2735" strokeWidth="3" />
      <path d="m55 36-16 20h10l-5 14 18-21H51Z" fill="#ffcb44" stroke="#ffe993" strokeWidth="2" />
    </>
    case 'book': return <><path d="M50 40q-9-9-24-8v31q14-1 24 7 11-8 24-7V32q-15-1-24 8Zm0 0v29M33 42l10 3m-10 5 10 3m15-8 9-3m-9 11 9-3" /></>
  }
}

export default function BadgeArtwork({ achievement }) {
  const id = useId()
  const shape = outlines[achievement.badgeIcon]
  return <svg className="badge-art" aria-hidden="true" viewBox="0 0 100 104" style={{ color: achievement.accentColor }}>
    <defs>
      <linearGradient id={id+'-rim'} x2=".72" y2="1" gradientUnits="objectBoundingBox">
        <stop stopColor="#f9f4dc" /><stop offset=".36" stopColor="#a4adb4" /><stop offset=".5" stopColor="#596575" /><stop offset=".78" stopColor="#c7c7bd" /><stop offset="1" stopColor="#596472" />
      </linearGradient>
      <linearGradient id={id+'-enamel'} x2=".45" y2="1">
        <stop stopColor="currentColor" /><stop offset=".4" stopColor="currentColor" stopOpacity=".56" /><stop offset="1" stopColor="currentColor" stopOpacity=".22" />
      </linearGradient>
    </defs>
    <path d={shape} transform="translate(0 4)" fill="#060c13" stroke="#070d15" strokeWidth="3" strokeLinejoin="round" />
    <path d={shape} fill={`url(#${id}-rim)`} stroke="#dae1de" strokeWidth="1" strokeLinejoin="round" />
    <g transform="translate(5 5) scale(.9)"><path d={shape} fill="#101b28" /><path d={shape} fill={`url(#${id}-enamel)`} /></g>
    <path d={shape} transform="translate(10 10) scale(.8)" fill="#0e1a28" fillOpacity=".78" stroke="currentColor" strokeOpacity=".8" strokeWidth="1.8" />
    <g fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><Mark icon={achievement.badgeIcon} /></g>
  </svg>
}
