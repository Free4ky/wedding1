type ContactsSectionProps = {
  id: string;
  background: string;
  intro: string;
  lines: readonly string[];
};

export function ContactsSection({
  id,
  background,
  intro,
  lines
}: ContactsSectionProps) {
  return (
    <section
      id={id}
      className="tilda-contacts"
      style={{ backgroundColor: background }}
    >
      <div className="tilda-container">
        <p className="tilda-contacts__intro">{intro}</p>
        {lines.map((line) => (
          <p key={line} className="tilda-contacts__line">
            {line}
          </p>
        ))}
      </div>
    </section>
  );
}
