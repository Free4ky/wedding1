/**
 * Контент сайта — замените плейсхолдеры на свои данные.
 * Структура секций повторяет порядок блоков на Tilda (cover → текст → карточка → дресс-код → фото → форма → контакты).
 */
export const siteContent = {
  meta: {
    title: "Приглашение на свадьбу"
  },

  cover: {
    coupleNames: "ИМЯ ЖЕНИХА и ИМЯ НЕВЕСТЫ",
    title: "Приглашение",
    dateLine: "ДД.ММ.ГГГГ",
    /** Фон первого экрана — ваше пригласительное изображение */
    backgroundImage: "/images/1.png"
  },

  intro: {
    background: "#f6e3da",
    /** Вступление для гостей */
    paragraphs: [
      "Дорогие гости!",
      "С радостью приглашаем вас разделить с нами один из самых важных дней в нашей жизни.",
      "Будем счастливы видеть вас рядом в этот особенный для нас день!"
    ]
  },

  /** Карточка «приглашение / дата / расписание» — дублируйте текстом ИЛИ оставьте одно дизайнерское изображение */
  invitationCard: {
    /** Если заполните scheduleHtml — покажется текст. Иначе — только изображение. */
    overline: "ПРИГЛАШЕНИЕ",
    dateTitle: "дата торжества",
    scheduleHtml: "" as string,
    /** /images/2.png — слайд с программой из вашего набора */
    imageSrc: "/images/2.png",
    imageAlt: "Приглашение и расписание"
  },

  dressCode: {
    /** /images/3.png — макет (без текстового блока «дресс-код», только картинка) */
    imageSrc: "/images/3.png",
    imageAlt: "Палитра и детали образа"
  },

  /** Дополнительные полноэкранные макеты подряд (4–6 из набора) */
  extraSlides: [
    { src: "/images/4.png", alt: "Приглашение, слайд 4" },
    { src: "/images/5.png", alt: "Приглашение, слайд 5" },
    { src: "/images/6.png", alt: "Приглашение, слайд 6" }
  ] as const,

  rsvp: {
    background: "#ffc6a8",
    title: "Ждём вас!",
    subtitle: "Подтвердите, если сможете прийти",
    submitLabel: "Отправить",
    /** Подключите Formspree / Getform / свой API и подставьте URL */
    formAction: "",
    selectOptions: [
      { value: "vench", label: "Буду только на торжестве (церемония)" },
      { value: "rest", label: "Буду только на банкете" },
      { value: "both", label: "Буду на церемонии и банкете" }
    ],
    namePlaceholder: "Ваше имя",
    phonePlaceholder: "Ваш телефон"
  },

  contacts: {
    background: "#ffc6a8",
    intro: "Свяжитесь с нами по всем вопросам:",
    lines: [
      "Имя +7 (000) 000-00-00",
      "Имя +7 (000) 000-00-00"
    ]
  }
} as const;

/** Id секций для навигации и якорей (как якоря на Tilda-странице) */
export const sectionNavIds = [
  "cover",
  "intro",
  "invitation",
  "dress",
  "extra-4",
  "extra-5",
  "extra-6",
  "rsvp",
  "contacts"
] as const;
