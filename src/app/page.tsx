import { PhotoSection } from "@/components/PhotoSection";
import { photos } from "@/data/photos";

export default function HomePage() {
  return (
    <main className="page page-scroll">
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
