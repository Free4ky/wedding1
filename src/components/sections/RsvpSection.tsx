"use client";

import { FormEvent, useState } from "react";

type RsvpOption = { value: string; label: string };

type RsvpSectionProps = {
  id: string;
  background: string;
  title: string;
  subtitle: string;
  submitLabel: string;
  formAction: string;
  selectOptions: readonly RsvpOption[];
  namePlaceholder: string;
  phonePlaceholder: string;
};

export function RsvpSection({
  id,
  background,
  title,
  subtitle,
  submitLabel,
  formAction,
  selectOptions,
  namePlaceholder,
  phonePlaceholder
}: RsvpSectionProps) {
  const [done, setDone] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    if (!formAction?.trim()) {
      e.preventDefault();
      setDone(true);
    }
  };

  return (
    <section id={id} className="tilda-rsvp" style={{ backgroundColor: background }}>
      <div className="tilda-container tilda-rsvp__inner">
        <h2 className="tilda-rsvp__title">{title}</h2>
        <p className="tilda-rsvp__subtitle">{subtitle}</p>

        {done && !formAction?.trim() ? (
          <p className="tilda-rsvp__hint">
            Укажите адрес отправки формы в <code>site-content.ts</code> (поле{" "}
            <code>rsvp.formAction</code>), например Formspree или свой endpoint.
          </p>
        ) : null}

        <form
          className="tilda-form"
          action={formAction?.trim() || undefined}
          method={formAction?.trim() ? "POST" : undefined}
          onSubmit={onSubmit}
        >
          <label className="tilda-form__field">
            <span className="sr-only">Ответ</span>
            <select name="attendance" className="tilda-form__select" required defaultValue="">
              <option value="" disabled>
                Выберите вариант
              </option>
              {selectOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>
          <label className="tilda-form__field">
            <span className="sr-only">Имя</span>
            <input
              type="text"
              name="name"
              autoComplete="name"
              placeholder={namePlaceholder}
              className="tilda-form__input"
              required
            />
          </label>
          <label className="tilda-form__field">
            <span className="sr-only">Телефон</span>
            <input
              type="tel"
              name="phone"
              autoComplete="tel"
              placeholder={phonePlaceholder}
              className="tilda-form__input"
              required
            />
          </label>
          <button type="submit" className="tilda-form__submit">
            {submitLabel}
          </button>
        </form>
      </div>
    </section>
  );
}
