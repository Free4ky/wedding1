import { InvitationScrollNav } from "@/components/InvitationScrollNav";
import { ContactsSection } from "@/components/sections/ContactsSection";
import { CoverSection } from "@/components/sections/CoverSection";
import { DressCodeSection } from "@/components/sections/DressCodeSection";
import { ImageBreakSection } from "@/components/sections/ImageBreakSection";
import { IntroBand } from "@/components/sections/IntroBand";
import { InvitationCardSection } from "@/components/sections/InvitationCardSection";
import { RsvpSection } from "@/components/sections/RsvpSection";
import { sectionNavIds, siteContent } from "@/data/site-content";

export default function HomePage() {
  const c = siteContent;
  const [e4, e5, e6] = c.extraSlides;

  return (
    <>
      <InvitationScrollNav sectionIds={sectionNavIds} />
      <main className="page invitation-page tilda-page">
        <CoverSection
          id="cover"
          coupleNames={c.cover.coupleNames}
          title={c.cover.title}
          dateLine={c.cover.dateLine}
          backgroundImage={c.cover.backgroundImage}
        />

        <IntroBand
          id="intro"
          background={c.intro.background}
          paragraphs={c.intro.paragraphs}
        />

        <InvitationCardSection
          id="invitation"
          overline={c.invitationCard.overline}
          dateTitle={c.invitationCard.dateTitle}
          scheduleHtml={c.invitationCard.scheduleHtml}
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

        <RsvpSection
          id="rsvp"
          background={c.rsvp.background}
          title={c.rsvp.title}
          subtitle={c.rsvp.subtitle}
          submitLabel={c.rsvp.submitLabel}
          formAction={c.rsvp.formAction}
          selectOptions={c.rsvp.selectOptions}
          namePlaceholder={c.rsvp.namePlaceholder}
          phonePlaceholder={c.rsvp.phonePlaceholder}
        />

        <ContactsSection
          id="contacts"
          background={c.contacts.background}
          intro={c.contacts.intro}
          lines={c.contacts.lines}
        />
      </main>
    </>
  );
}
