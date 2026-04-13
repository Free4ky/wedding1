import { PhotoSection } from "@/components/PhotoSection";
import { ScrollChrome } from "@/components/ScrollChrome";
import { photos } from "@/data/photos";

export default function HomePage() {
  return (
    <main className="page page-scroll">
      <ScrollChrome slideCount={photos.length} />
      {photos.map((photo, index) => (
        <PhotoSection
          key={photo.id}
          src={photo.src}
          alt={photo.alt}
          priority={index === 0}
        />
      ))}
    </main>
  );
}
