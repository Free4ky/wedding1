import { InvitationScrollNav } from "@/components/InvitationScrollNav";
import { PhotoSection } from "@/components/PhotoSection";
import { photos } from "@/data/photos";

export default function HomePage() {
  const slideIds = photos.map((p) => p.id);

  return (
    <>
      <h1 className="sr-only">Приглашение на свадьбу</h1>
      <main className="page invitation-page">
        <InvitationScrollNav
          slideCount={photos.length}
          slideIds={slideIds}
        />
        <div className="focus-fade-overlay" aria-hidden="true" />
        {photos.map((photo, index) => (
          <PhotoSection
            key={photo.id}
            id={photo.id}
            src={photo.src}
            alt={photo.alt}
            priority={index === 0}
          />
        ))}
      </main>
    </>
  );
}
