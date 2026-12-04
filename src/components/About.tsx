import { aboutParagraphs, experience, facts } from '../data/site'
import { BandHead, Reveal, Shell } from './Shell'

export function About() {
  return (
    <section
      id="about"
      className="border-b border-edge py-[clamp(60px,8vw,110px)]"
    >
      <Shell>
        <BandHead title="About" />

        <div className="grid items-start gap-[clamp(32px,5vw,72px)] lg:[grid-template-columns:minmax(0,1.35fr)_minmax(0,1fr)]">
          <Reveal>
            <div>
              {aboutParagraphs.map((text) => (
                <p
                  key={text.slice(0, 24)}
                  className="mb-5 max-w-[62ch] text-inksoft last:mb-0"
                >
                  {text}
                </p>
              ))}

              <div className="mt-9 border-t border-edge pt-6">
                <h3 className="m-0 font-display text-xl font-semibold">
                  Experience
                </h3>
                {experience.map((item) => (
                  <article
                    key={`${item.organization}-${item.role}`}
                    className="mt-5 border-l-2 border-beam pl-5"
                  >
                    <h4 className="m-0 font-display text-base font-semibold">
                      {item.role}
                    </h4>
                    <p className="mt-1 text-inksoft">{item.organization}</p>
                    <p className="mt-1 font-mono text-xs text-muted">
                      {item.period}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <dl className="m-0 rounded-[3px] border border-edge bg-panel p-[clamp(20px,2.6vw,30px)] backdrop-blur-[6px]">
              {facts.map((fact, i) => (
                <div
                  key={fact.label}
                  className={
                    i > 0 ? 'mt-[18px] border-t border-edge pt-[18px]' : ''
                  }
                >
                  <dt className="mb-[5px] font-mono text-xs text-dim">
                    {fact.label}
                  </dt>
                  <dd className="m-0 text-base leading-[1.45]">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Shell>
    </section>
  )
}
