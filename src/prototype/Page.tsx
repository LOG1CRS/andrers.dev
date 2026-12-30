import { becomes, contact, hero, links, path, reuse, stance, toolkit } from "./content";
import { Light } from "./Light";
import { Nav } from "./Nav";
import { Signature } from "./Signature";
import { Stage } from "./Stage";
import { Work } from "./Work";

/** data-hall: scene, power of the light, presence of the glass, camera advance. */
export function Page() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Stage />
      <Nav />
      <main id="main" tabIndex={-1}>
        <section id="top" className="hero" data-hall="0 1 1 0">
          <div className="hero-copy">
            <h1>
              {hero.title.map((l) => (
                <span key={l}>{l} </span>
              ))}
            </h1>
            <div className="hero-who">
              <p>{hero.intro}</p>
              <p className="soft">{hero.role}</p>
            </div>
          </div>
        </section>

        <div className="becomes">
          {becomes.map((b, i) => (
            <section key={b.word} className="become" aria-label={b.word} data-hall={`${i} 1 1 1`}>
              <p>{b.text}</p>
            </section>
          ))}
        </div>

        <section id="stance" className="stance" data-hall="2 0 0 1">
          <h2>{stance.title}</h2>
          <div className="stance-lines">
            {stance.lines.map((l) => (
              <p key={l} data-focus>
                {l}
              </p>
            ))}
          </div>
          <p className="stance-end">{stance.end}</p>
        </section>

        <Work />

        <section className="reuse" data-hall="3 1 1 0.3" aria-labelledby="reuse-title">
          <div className="reuse-copy">
            <h2 id="reuse-title">{reuse.title}</h2>
            <p>{reuse.text}</p>
            <p className="soft">{reuse.figure}</p>
          </div>
        </section>

        <section id="path" className="path" data-hall="4 0 0 0" data-covers>
          <h2>{path.title}</h2>
          <ol>
            {path.roles.map((r) => (
              <li key={r.when}>
                <p className="path-when">{r.when}</p>
                <div>
                  <h3>{r.role}</h3>
                  <p className="path-place">{r.place}</p>
                </div>
                <p className="path-text">{r.text}</p>
              </li>
            ))}
            <li className="path-next">
              <p className="path-when">{path.next.when}</p>
              <h3 data-focus>{path.next.role}</h3>
            </li>
          </ol>
        </section>

        <section id="toolkit" className="toolkit" data-hall="4 0 0 0" data-covers>
          <div className="toolkit-light" data-beam>
            <div className="toolkit-head">
              <h2>{toolkit.title}</h2>
              <p>{toolkit.now}</p>
            </div>
            <dl className="toolkit-skills">
              {toolkit.skills.map((s) => (
                <div key={s.name}>
                  <dt>{s.name}</dt>
                  <dd>{s.items}</dd>
                </div>
              ))}
            </dl>
            <div className="toolkit-formal">
              <div>
                <h3>Degree</h3>
                <p>{toolkit.degree.name}</p>
                <p>{toolkit.degree.place}</p>
              </div>
              <div>
                <h3>Certifications</h3>
                <ul>
                  {toolkit.certifications.map((c) => (
                    <li key={c.name}>
                      {c.name} <span>{c.place}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>Languages</h3>
                <ul>
                  {toolkit.languages.map((l) => (
                    <li key={l.name}>
                      {l.name} <span>{l.place}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact" data-hall="4 1 1 0">
          <div className="contact-copy">
            <h2>{contact.title}</h2>
            <a className="contact-mail" href={`mailto:${links.email}`}>
              {links.email}
            </a>
            <p className="contact-more">
              <a href={links.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href={links.cv} target="_blank" rel="noreferrer">
                CV (PDF)
              </a>
            </p>
          </div>
          <footer className="foot">
            <Signature />
            <p>© 2026 André Ruiz Sandoval</p>
          </footer>
        </section>
      </main>
      <Light />
    </>
  );
}
