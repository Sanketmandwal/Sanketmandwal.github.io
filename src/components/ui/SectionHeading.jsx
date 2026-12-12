export default function SectionHeading({ as: Heading = 'h2', id, description, children }) {
  return (
    <header>
      <Heading id={id} className="font-heading text-4xl leading-tight font-semibold tracking-tight sm:text-6xl">
        {children}
      </Heading>
      {description && <p className="mt-3 text-lg text-muted">{description}</p>}
    </header>
  )
}
