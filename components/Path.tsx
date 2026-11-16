import { DICT, TOOLS, type Lang } from "@/content/site";
import s from "./Path.module.css";

/** Experience as native <details> rows, education and certifications, tools marquee. */
export default function Path({ lang }: { lang: Lang }) {
  const t = DICT[lang].path;
  return (
    <section className={s.section} aria-labelledby="recorrido-title">
      <header className={s.head}>
        <p className={`mono ${s.label}`}>{t.label}</p>
        <h2 id="recorrido-title" className={s.title}>{t.title}</h2>
      </header>

      <div className={s.jobs}>
        {t.jobs.map((job, i) =>
          job.points.length ? (
            <details key={i} className={s.job} open={i === 0} name="jobs">
              <summary className={s.row}>
                <span className={`mono ${s.years}`}>{job.years}</span>
                <span className={s.role}>{job.role}</span>
                <span className={s.org}>{job.org}</span>
                <span className={s.plus} aria-hidden="true" />
              </summary>
              <div className={s.body}>
                <p className={`mono ${s.kind}`}>{job.kind}</p>
                <ul className={s.points}>
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </details>
          ) : (
            <div key={i} className={`${s.job} ${s.row} ${s.flat}`}>
              <span className={`mono ${s.years}`}>{job.years}</span>
              <span className={s.role}>{job.role}</span>
              <span className={s.org}>{job.org}</span>
            </div>
          )
        )}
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
          <p className={`${s.dim} ${s.gap}`}>{t.certOrg}</p>
          <ul className={s.list}>
            {t.certs.map((c) => (
              <li key={c.name}>
                <span className={`mono ${s.years}`}>{c.date}</span>
                <span>{c.name}</span>
              </li>
            ))}
          </ul>
          <h3 className={`mono ${s.label} ${s.gapLg}`}>{t.langLabel}</h3>
          <p className={s.gap}>{t.langs}</p>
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
