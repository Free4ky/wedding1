type PhotoSectionProps = {
  id: number;
  src: string;
  alt: string;
  priority?: boolean;
};

export function PhotoSection({
  id,
  src,
  alt,
  priority = false
}: PhotoSectionProps) {
  return (
    <section id={`slide-${id}`} className="photo-section">
      <div className="photo-frame">
        {/* eslint-disable-next-line @next/next/no-img-element -- надёжный показ дизайнерских PNG без кропа */}
        <img
          src={src}
          alt={alt}
          className="photo"
          loading={priority ? "eager" : "lazy"}
          decoding="async"
        />
      </div>
    </section>
  );
}
