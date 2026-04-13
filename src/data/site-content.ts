/**
 * Контент сайта — пути к макетам приглашений (дизайнерские PNG).
 */
export const siteContent = {
  meta: {
    title: "Приглашение на свадьбу"
  },

  cover: {
    backgroundImage: "/images/1.png"
  },

  invitationCard: {
    imageSrc: "/images/2.png",
    imageAlt: "Приглашение и расписание"
  },

  dressCode: {
    imageSrc: "/images/3.png",
    imageAlt: "Палитра и детали образа"
  },

  extraSlides: [
    { src: "/images/4.png", alt: "Приглашение, слайд 4" },
    { src: "/images/5.png", alt: "Приглашение, слайд 5" },
    { src: "/images/6.png", alt: "Приглашение, слайд 6" }
  ] as const
} as const;
