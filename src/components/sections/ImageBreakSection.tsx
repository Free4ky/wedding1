type ImageBreakSectionProps = {
  id: string;
  src: string;
  alt: string;
};

export function ImageBreakSection({ id, src, alt }: ImageBreakSectionProps) {
  return (
    <section id={id} className="tilda-image-break">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="tilda-image-break__img" loading="lazy" decoding="async" />
    </section>
  );
}
