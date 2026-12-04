import { useEffect, useRef, type PointerEvent } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { alsoBuilt, projects, type Project } from '../data/site'
import { useInView, useReducedMotion } from '../hooks'
import { BandHead, Shell } from './Shell'

gsap.registerPlugin(ScrollTrigger)

function Entry({
  project,
  calm,
  index,
  onFocus,
}: {
  project: Project
  calm: boolean
  index: number
  onFocus: () => void
}) {
  const [ref, seen] = useInView<HTMLElement>()
  const lit = calm || seen

  function trackPointer(e: PointerEvent<HTMLElement>) {
    if (calm) return
    const el = e.currentTarget
    const box = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - box.left}px`)
    el.style.setProperty('--my', `${e.clientY - box.top}px`)
  }

  return (
    <article
      ref={ref}
      role="listitem"
      onPointerMove={trackPointer}
      onFocusCapture={onFocus}
      className={`project-card group relative transition-all duration-700 ease-out ${
        lit ? 'translate-y-0 opacity-100' : 'translate-y-[18px] opacity-0'
      }`}
      aria-label={`Project ${index + 1} of ${projects.length}: ${project.title}`}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 bg-[radial-gradient(340px_circle_at_var(--mx,50%)_var(--my,50%),rgb(59_107_255_/_0.13),transparent_70%)] group-hover:opacity-100"
      />

      <div className="relative flex items-center justify-between gap-4 border-b border-edge pb-4">
        <p className="m-0 font-mono text-[12.5px] text-beamlite">
          {project.kind}
        </p>
        <span className="font-mono text-[11px] text-dim" aria-hidden>
          {String(index + 1).padStart(2, '0')} /{' '}
          {String(projects.length).padStart(2, '0')}
        </span>
      </div>

      <h3 className="relative m-0 mt-6 font-display text-[clamp(26px,3vw,38px)] leading-[1.1] font-extrabold tracking-[-0.028em]">
        {project.href ? (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-linear-to-r from-beam to-beam bg-[length:0%_2px] bg-position-[0_100%] bg-no-repeat pb-[3px] transition-[background-size] duration-400 hover:bg-[length:100%_2px]"
          >
            {project.title}
          </a>
        ) : (
          project.title
        )}
      </h3>

      <p className="relative mt-4 max-w-[64ch] text-inksoft">{project.body}</p>
      <p className="relative mt-3 max-w-[64ch] text-[15.5px] text-muted">
        {project.build}
      </p>

      <div className="relative mt-auto flex flex-wrap items-center gap-x-3.5 gap-y-3 pt-6 font-mono text-[12.5px]">
        {project.href ? (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-[2px] border border-beam bg-beam px-[14px] py-1.5 font-medium text-void shadow-[0_0_18px_rgb(59_107_255_/_0.25)] transition-all hover:-translate-y-0.5 hover:bg-beam/90"
          >
            Preview
          </a>
        ) : (
          <span className="inline-flex items-center gap-2 rounded-[2px] border border-edgehi px-[13px] py-1.5 text-dim opacity-70">
            Preview soon
          </span>
        )}

        {project.links?.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-[2px] border border-edgehi px-[13px] py-1.5 text-beamlite transition-all hover:border-beam hover:bg-beam/15 hover:shadow-[0_0_18px_rgb(59_107_255_/_0.3)]"
          >
            {link.label}
          </a>
        ))}
        <span
          className={`inline-flex items-center gap-2 py-1.5 ${
            project.status.live ? 'text-live' : 'text-dim'
          }`}
        >
          <span className="size-1.5 shrink-0 rounded-full bg-current" aria-hidden />
          {project.status.label}
        </span>
      </div>
    </article>
  )
}

export function Work() {
  const calm = useReducedMotion()
  const stageRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (calm || !stageRef.current || !trackRef.current || !progressRef.current) {
      return
    }

    const stage = stageRef.current
    const track = trackRef.current
    const progress = progressRef.current
    const media = gsap.matchMedia()

    media.add(
      '(min-width: 1100px) and (min-height: 760px) and (prefers-reduced-motion: no-preference)',
      () => {
        const distance = () => Math.max(0, track.scrollWidth - stage.clientWidth)
        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          onUpdate: (animation) =>
            gsap.set(progress, { scaleX: animation.progress() }),
          scrollTrigger: {
            id: 'work-horizontal',
            trigger: stage,
            pin: stage,
            start: 'top top+=72px',
            end: () => `+=${distance()}`,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        })

        return () => {
          tween.scrollTrigger?.kill()
          tween.kill()
        }
      },
    )

    return () => media.revert()
  }, [calm])

  function revealFocusedProject(index: number) {
    const trigger = ScrollTrigger.getById('work-horizontal')
    const stage = stageRef.current
    const track = trackRef.current
    const card = track?.children[index] as HTMLElement | undefined

    if (!trigger || !stage || !track || !card) return

    const stageBounds = stage.getBoundingClientRect()
    const cardBounds = card.getBoundingClientRect()
    if (cardBounds.left >= stageBounds.left && cardBounds.right <= stageBounds.right) {
      return
    }

    const distance = Math.max(1, track.scrollWidth - stage.clientWidth)
    const progress = Math.min(1, card.offsetLeft / distance)
    window.scrollTo({
      top: trigger.start + progress * (trigger.end - trigger.start),
      behavior: 'auto',
    })
  }

  return (
    <section
      id="work"
      className="border-b border-edge py-[clamp(60px,8vw,110px)]"
    >
      <Shell>
        <BandHead
          title="Selected work"
          note="Shipped products and products in progress. Each one is real code I wrote, not a tutorial follow-along."
        />

        <div ref={stageRef} className="work-stage">
          <div
            ref={trackRef}
            className="work-track"
            role="list"
            aria-label="Selected projects"
          >
            {projects.map((project, index) => (
              <Entry
                key={project.id}
                project={project}
                calm={calm}
                index={index}
                onFocus={() => revealFocusedProject(index)}
              />
            ))}
          </div>
          <div className="work-scrollbar" aria-hidden="true">
            <span ref={progressRef} />
          </div>
        </div>

        <div className="mt-[clamp(36px,4vw,54px)] rounded-[3px] border border-edge bg-panel p-[clamp(22px,3vw,34px)] backdrop-blur-[6px]">
          <h3 className="m-0 mb-[18px] font-mono text-[12.5px] font-normal text-muted">
            Also built
          </h3>
          <ul className="m-0 grid list-none gap-4 p-0">
            {alsoBuilt.map((item) => (
              <li key={item.name} className="max-w-[64ch]">
                <b className="font-display font-semibold text-ink">
                  {item.name}
                </b>{' '}
                — {item.text}
              </li>
            ))}
          </ul>
        </div>
      </Shell>
    </section>
  )
}
