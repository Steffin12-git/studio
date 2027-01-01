import { about, highlights, resumeUrl, socialLinks } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { DataJourney } from './DataJourney';

export default function Hero() {
  return (
    <section id="home" className="hero-glow relative overflow-hidden">
      <div className="page flex min-h-[100svh] flex-col pt-24">
        <div className="relative flex flex-1 flex-col justify-center gap-y-6 py-10">
          <div className="relative z-10 max-w-xl lg:max-w-md xl:max-w-xl">
            <h1>
              <span className="block text-[clamp(2.9rem,6.2vw,6rem)] font-extrabold leading-[0.98] tracking-[-0.04em]">
                {['Steffin', 'Thomas'].map((word) => (
                  <span key={word} className="block">
                    {word}{' '}
                  </span>
                ))}
              </span>
              <span className="mt-4 block text-2xl font-bold leading-normal tracking-normal text-primary [font-stretch:112%] md:text-3xl">{about.role}</span>
            </h1>
            <p className="mt-6 text-xl font-medium leading-snug">{about.headline}</p>
            <p className="mt-3 leading-relaxed text-foreground/85">{about.bio}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button asChild size="lg" className="rounded-full text-base font-semibold">
                <a href="#work">View work</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full bg-transparent text-base font-semibold">
                <a href="#contact">Let&apos;s talk</a>
              </Button>
              <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="text-link py-2">
                CV
              </a>
              {socialLinks.slice(0, 2).map((link) => (
                <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" className="text-link py-2">
                  {link.name}
                </a>
              ))}
            </div>
          </div>
          <div className="mx-auto w-full max-w-[24rem] lg:absolute lg:right-0 lg:top-1/2 lg:w-[min(46%,40rem,60svh)] lg:max-w-none lg:-translate-y-1/2">
            <DataJourney />
          </div>
        </div>

        <dl className="relative z-10 grid grid-cols-2 gap-x-8 gap-y-7 border-t border-foreground/15 py-7 lg:grid-cols-4">
          {highlights.map((item) => (
            <div key={item.label} className="flex flex-col">
              <dt className="order-2 mt-2 font-semibold leading-snug">{item.label}</dt>
              <dd className="order-1 text-[clamp(1.75rem,2.8vw,2.5rem)] font-extrabold leading-none tracking-[-0.03em] text-primary [font-stretch:125%]">{item.value}</dd>
              <dd className="order-3 mt-1 max-w-[17rem] text-sm leading-snug text-foreground/80">{item.note}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
