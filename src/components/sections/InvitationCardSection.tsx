type InvitationCardSectionProps = {
  id: string;
  overline: string;
  dateTitle: string;
  scheduleHtml: string;
  imageSrc: string;
  imageAlt: string;
};

export function InvitationCardSection({
  id,
  overline,
  dateTitle,
  scheduleHtml,
  imageSrc,
  imageAlt
}: InvitationCardSectionProps) {
  const showText = scheduleHtml.trim().length > 0;

  return (
    <section id={id} className="tilda-invitation">
      <div className="tilda-invitation__bg" aria-hidden="true" />
      <div className="tilda-container">
        <div className="tilda-invitation__card">
          <p className="tilda-invitation__overline">{overline}</p>
          <h2 className="tilda-invitation__date-title">{dateTitle}</h2>
          {showText ? (
            <div
              className="tilda-invitation__schedule"
              dangerouslySetInnerHTML={{ __html: scheduleHtml }}
            />
          ) : (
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
          )}
        </div>
      </div>
    </section>
  );
}
