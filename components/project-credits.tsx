type CreditsProps = {
  entries: [role: string, ...names: string[]][];
};

export function ProjectCredits({ entries }: CreditsProps) {
  return (
    <section id="credits" className="project-credits" aria-labelledby="credits-heading">
      <h2 id="credits-heading">CREDITS</h2>
      <dl>
        {entries.map(([role, ...names]) => (
          <div key={role}>
            <dt>{role}</dt>
            {names.map(name => <dd key={name}>{name}</dd>)}
          </div>
        ))}
      </dl>
    </section>
  );
}
