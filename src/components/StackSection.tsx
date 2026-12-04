import { stackGroups } from '../data/site'
import { useReducedMotion } from '../hooks'
import { BandHead, Reveal, Shell } from './Shell'

const marqueeItems = [...new Set(stackGroups.flatMap((group) => group.items))]

export function StackSection() {
  const calm = useReducedMotion()

  return (
    <section
      id="stack"
      className="border-b border-edge py-[clamp(60px,8vw,110px)]"
    >
      <Shell>
        <BandHead
          title="What I work with"
          note="Deep in React and TypeScript, comfortable enough on the backend to build and deploy an API on my own."
        />

        <div className="grid gap-[clamp(24px,3vw,34px)] [grid-template-columns:repeat(auto-fit,minmax(240px,1fr))]">
          {stackGroups.map((group, index) => (
            <Reveal key={group.title} className="h-full" delay={index * 100}>
              <div
                className={`h-full rounded-[3px] border border-edge bg-panel p-[clamp(20px,2.6vw,28px)] backdrop-blur-[6px] transition-all duration-300 hover:border-edgehi ${
                  calm ? '' : 'hover:-translate-y-[3px]'
                }`}
              >
                <h3 className="m-0 mb-2.5 border-b-2 border-beam pb-3 font-display text-[17px] font-semibold">
                  {group.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.55] text-muted">
                  {group.note}
                </p>
                <ul className="mt-[18px] grid list-none gap-[9px] p-0 font-mono text-[13px] text-[#B9CFDA]">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-baseline gap-2.5">
                      <span
                        aria-hidden
                        className="size-[5px] shrink-0 -translate-y-0.5 rounded-full bg-beam"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="stack-marquee" aria-hidden="true">
          <div className="stack-marquee-track">
            {[0, 1].map((copy) => (
              <div className="stack-marquee-group" key={copy}>
                {marqueeItems.map((item) => (
                  <span className="stack-marquee-item" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </Shell>
    </section>
  )
}
