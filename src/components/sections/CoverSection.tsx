type CoverSectionProps = {
  id: string;
  backgroundImage: string;
};

export function CoverSection({ id, backgroundImage }: CoverSectionProps) {
  return (
    <section id={id} className="tilda-cover">
      <div className="tilda-cover__frame">
        {/* eslint-disable-next-line @next/next/no-img-element -- полноэкранный макет */}
        <img
          src={backgroundImage}
          alt=""
          className="tilda-cover__img"
          width={1080}
          height={1920}
          decoding="async"
          fetchPriority="high"
        />
      </div>
      <div className="tilda-cover__arrow" aria-hidden="true">
        <svg
          viewBox="0 0 38.417 18.592"
          width="38"
          height="19"
          className="tilda-cover__arrow-svg"
        >
          <path
            fill="currentColor"
            d="M19.208 18.592a.95.95 0 0 1-.673-.261L.327 1.74a1.001 1.001 0 1 1 1.413-1.413L19.208 16.24 36.743.261A1 1 0 1 1 38.091 1.68L19.88 18.33a.95.95 0 0 1-.672.262z"
          />
        </svg>
      </div>
    </section>
  );
}
