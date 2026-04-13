import { CoverSection } from "@/components/sections/CoverSection";
import { DressCodeSection } from "@/components/sections/DressCodeSection";
import { ImageBreakSection } from "@/components/sections/ImageBreakSection";
import { InvitationCardSection } from "@/components/sections/InvitationCardSection";
import { siteContent } from "@/data/site-content";

export default function HomePage() {
  const c = siteContent;
  const [e4, e5, e6] = c.extraSlides;

  return (
    <main className="page invitation-page tilda-page">
      <h1 className="sr-only">{c.meta.title}</h1>
      <CoverSection id="cover" backgroundImage={c.cover.backgroundImage} />

      <InvitationCardSection
        id="invitation"
        imageSrc={c.invitationCard.imageSrc}
        imageAlt={c.invitationCard.imageAlt}
      />

      <DressCodeSection
        id="dress"
        imageSrc={c.dressCode.imageSrc}
        imageAlt={c.dressCode.imageAlt}
      />

      <ImageBreakSection id="extra-4" src={e4.src} alt={e4.alt} />
      <ImageBreakSection id="extra-5" src={e5.src} alt={e5.alt} />
      <ImageBreakSection id="extra-6" src={e6.src} alt={e6.alt} />
    </main>
  );
}
