type DressCodeSectionProps = {
  id: string;
  imageSrc: string;
  imageAlt: string;
};

export function DressCodeSection({ id, imageSrc, imageAlt }: DressCodeSectionProps) {
  return (
    <section id={id} className="tilda-dress tilda-dress--image-only">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imageSrc}
        alt={imageAlt}
        className="tilda-dress__img"
        loading="lazy"
        decoding="async"
      />
    </section>
  );
}
