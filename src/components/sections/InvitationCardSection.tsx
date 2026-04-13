type InvitationCardSectionProps = {
  id: string;
  imageSrc: string;
  imageAlt: string;
};

export function InvitationCardSection({ id, imageSrc, imageAlt }: InvitationCardSectionProps) {
  return (
    <section id={id} className="tilda-invitation">
      <div className="tilda-container">
        <div
          className="tilda-invitation__card"
          style={{ border: "4px solid #303e2c" }}
        >
          <figure className="tilda-invitation__figure">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageSrc}
              alt={imageAlt}
              className="tilda-invitation__img"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
