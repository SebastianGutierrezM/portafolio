"use client";

import { useState } from "react";
import { DICT, TOOLS, type Lang } from "@/content/site";
import s from "./Path.module.css";

/** Experience as an interactive animated accordion, education, certifications, and tools marquee. */
export default function Path({ lang }: { lang: Lang }) {
  const t = DICT[lang].path;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className={s.section} aria-labelledby="recorrido-title">
      <header className={s.head}>
        <p className={`mono ${s.label}`}>{t.label}</p>
        <h2 id="recorrido-title" className={s.title}>{t.title}</h2>
      </header>

      <div className={s.jobs}>
        {t.jobs.map((job, i) => {
          const isOpen = openIndex === i;
          return job.points.length ? (
            <div key={i} className={s.job}>
              <button
                type="button"
                className={s.row}
                onClick={() => toggle(i)}
                aria-expanded={isOpen}
                aria-controls={`job-panel-${i}`}
                data-open={isOpen}
              >
                <span className={`mono ${s.years}`}>{job.years}</span>
                <span className={s.role}>{job.role}</span>
                <span className={s.org}>{job.org}</span>
                <span className={s.plus} aria-hidden="true" />
              </button>
              <div
                id={`job-panel-${i}`}
                className={s.contentWrapper}
                data-open={isOpen}
                role="region"
                aria-label={`${job.role} - ${job.org}`}
              >
                <div className={s.inner}>
                  <div className={s.body}>
                    <p className={`mono ${s.kind}`}>{job.kind}</p>
                    <ul className={s.points}>
                      {job.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div key={i} className={`${s.job} ${s.row} ${s.flat}`}>
              <span className={`mono ${s.years}`}>{job.years}</span>
              <span className={s.role}>{job.role}</span>
              <span className={s.org}>{job.org}</span>
            </div>
          );
        })}
      </div>

      <div className={s.cols}>
        <div>
          <h3 className={`mono ${s.label}`}>{t.eduLabel}</h3>
          <ul className={s.list}>
            {t.studies.map((st) => (
              <li key={st.title}>
                <span className={`mono ${s.years}`}>{st.years}</span>
                <span>
                  <strong>{st.title}</strong>
                  <br />
                  <span className={s.dim}>{st.org}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className={`mono ${s.label}`}>{t.certLabel}</h3>
          <ul className={s.list}>
            {t.certs.map((c) => (
              <li key={c.name}>
                <span className={`mono ${s.years}`}>{c.date}</span>
                <span>{c.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={s.tools}>
        <h3 className="sr-only">{t.toolsLabel}</h3>
        <ul className="sr-only">
          {TOOLS.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
        <div className={s.marquee} aria-hidden="true">
          {[0, 1].map((k) => (
            <div key={k} className={s.track}>
              {TOOLS.map((tool) => (
                <span key={tool} className={s.tool}>
                  {tool}
                  <i />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
