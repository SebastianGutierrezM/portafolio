"use client";

import { useEffect, useRef, useState } from "react";
import { CONTACT, DICT, type Lang } from "@/content/site";
import s from "./Contact.module.css";

/** Act III: no form. A tap-to-copy email and a two-tap message composer that opens WhatsApp or mail. */
export default function Contact({ lang }: { lang: Lang }) {
  const t = DICT[lang].contact;
  const [copied, setCopied] = useState(false);
  const [need, setNeed] = useState(t.needs[0].id);
  const [when, setWhen] = useState(t.whens[1].id);
  const [clock, setClock] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const format = new Intl.DateTimeFormat(lang === "es" ? "es-CO" : "en-US", { hour: "numeric", minute: "2-digit", timeZone: CONTACT.timeZone });
    const tick = () => setClock(format.format(new Date()));
    tick();
    const id = setInterval(tick, 20_000);
    return () => {
      clearInterval(id);
      clearTimeout(timer.current);
    };
  }, [lang]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${CONTACT.email}`;
    }
  };

  const message = t.message(t.needs.find((n) => n.id === need)!.phrase, t.whens.find((w) => w.id === when)!.phrase);
  const whatsapp = `https://wa.me/${CONTACT.whatsappUsername}?text=${encodeURIComponent(message)}`;
  const mail = `mailto:${CONTACT.email}?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(message)}`;

  return (
    <section id="contacto" className={s.contact} data-tone-zone aria-label={t.title}>
      <div className={s.direct}>
        <p className={s.lead}>{t.lead}</p>
        <button type="button" className={s.email} onClick={copy} aria-label={`${t.copy}: ${CONTACT.email}`}>
          <span>{CONTACT.email}</span>
        </button>
        <p className={`mono ${s.status}`} role="status" data-show={copied}>{copied ? t.copied : ""}</p>
      </div>

      <form className={s.composer} onSubmit={(e) => e.preventDefault()} aria-label={t.composerLabel}>
        <p className={`mono ${s.composerLabel}`}>{t.composerLabel}</p>
        <fieldset className={s.field}>
          <legend className="mono">{t.needLabel}</legend>
          <div className={s.chips}>
            {t.needs.map((n) => (
              <label key={n.id} className={s.chip}>
                <input type="radio" name="need" value={n.id} checked={need === n.id} onChange={() => setNeed(n.id)} />
                <span>{n.chip}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset className={s.field}>
          <legend className="mono">{t.whenLabel}</legend>
          <div className={s.chips}>
            {t.whens.map((w) => (
              <label key={w.id} className={s.chip}>
                <input type="radio" name="when" value={w.id} checked={when === w.id} onChange={() => setWhen(w.id)} />
                <span>{w.chip}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <p className={`serif ${s.message}`} aria-live="polite">“{message}”</p>
        <div className={s.actions}>
          <a className={`${s.button} ${s.solid}`} href={whatsapp} target="_blank" rel="noopener noreferrer">{t.whatsapp}<Arrow /></a>
          <a className={s.button} href={mail}>{t.mail}<Arrow /></a>
        </div>
      </form>

      <footer className={s.footer}>
        <p className="mono">{t.clock} <span className={s.time}>{clock ?? "··:··"}</span></p>
        <ul className={s.links}>
          <li><a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer">{t.linkedin}<Arrow /></a></li>
          <li><a href={CONTACT.cv} download>{t.cv}<Arrow down /></a></li>
          <li><a href={`https://wa.me/${CONTACT.whatsappUsername}`} target="_blank" rel="noopener noreferrer">WhatsApp: {CONTACT.whatsappHandle}<Arrow /></a></li>
        </ul>
        <p className={`mono ${s.legal}`}>
          <span>© {new Date().getFullYear()} Sebastián Gutiérrez Martín · {t.rights}</span>
          <a href="#top">{t.top} ↑</a>
        </p>
      </footer>
    </section>
  );
}

function Arrow({ down }: { down?: boolean }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" style={{ rotate: down ? "135deg" : undefined }}>
      <path d="M3 11 11 3M5 3h6v6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
