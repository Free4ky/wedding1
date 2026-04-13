type IntroBandProps = {
  id: string;
  background: string;
  paragraphs: readonly string[];
};

export function IntroBand({ id, background, paragraphs }: IntroBandProps) {
  return (
    <section
      id={id}
      className="tilda-intro"
      style={{ backgroundColor: background }}
    >
      <div className="tilda-container">
        <div className="tilda-intro__text">
          {paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
