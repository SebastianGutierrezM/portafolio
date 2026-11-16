import { LOGO } from "@/content/generated/logo";
import { DICT, type Lang } from "@/content/site";
import MotionToggle from "./MotionToggle";
import s from "./Hero.module.css";

/** Act I opening: the monogram assembles itself. */
export default function Hero({ lang }: { lang: Lang }) {
  const t = DICT[lang].hero;
  return (
    <section className={s.hero} id="top">
      <div className={s.grain} aria-hidden="true" />
      <div className={s.figure}>
        <svg className={s.mark} viewBox={`0 0 ${LOGO.w} ${LOGO.h}`} aria-hidden="true">
          <path className={s.markS} d={LOGO.s} fillRule="evenodd" />
          <path className={s.markG} d={LOGO.g} fillRule="evenodd" />
        </svg>
      </div>
      <div className={s.scrim} aria-hidden="true" />
      <div className={s.copy}>
        <p className={`mono ${s.eyebrow}`}>{t.eyebrow}</p>
        <h1 className={s.name} aria-label="Sebastián Gutiérrez Martín">
          <span className={s.line} aria-hidden="true"><span>{t.first}</span></span>
          <span className={`${s.line} ${s.last}`} aria-hidden="true"><span>{t.last}</span></span>
        </h1>
        <p className={s.lead}>{t.lead}</p>
      </div>
      <p className={`mono ${s.scroll}`} aria-hidden="true">
        <span className={s.scrollLine} />
        {t.scroll}
      </p>
      <MotionToggle lang={lang} />
    </section>
  );
}
