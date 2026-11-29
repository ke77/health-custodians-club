import Image from 'next/image'
import { Image as ImageIcon } from 'lucide-react'
import { Reveal } from '@/components/ui/reveal'

// set to a file in public/ once the club supplies a group photo; until then the placeholder frame shows
const PHOTO_SRC: string | null = null

export function AboutIntro() {
  return (
    <>
      <section className='bg-paper'>
        <div className='container-site pt-3 md:pt-14'>
          <Reveal className='grid gap-10 lg:grid-cols-2 lg:gap-16'>
            <h1 className='heading-section text-ink'>
              How do we, as health science students, impact lives?
            </h1>

            {/* top padding lines the lead up with the heading's first line */}
            <div className='flex flex-col gap-5 lg:pt-3'>
              <p className='font-body text-md md:text-lg font-semibold text-ink leading-[1.5]'>
                We have come to the realisation that most of the things we are taught in class are ultimately impact-oriented. The knowledge we acquire is not meant to remain within the four walls of the lecture hall or laboratory; it is meant to make a difference in people&apos;s lives.
              </p>
              <p className='font-body text-base md:text-md text-ink/70 leading-[1.7]'>
                 If we can use the little knowledge we have as students to help people prevent diseases, adopt healthier lifestyles, and make informed health decisions, then imagine how many lives we could save if proper initiatives were put in place to educate communities on healthy living.
              </p>
              <p className='font-body text-base md:text-md text-ink/70 leading-[1.7]'>
                 This is exactly what the Health Custodians Club stands for: transforming the knowledge we acquire into meaningful action, promoting health awareness, preventing diseases, and making a positive impact on lives.
              </p>
              <p className='font-body text-base md:text-md text-ink/70 leading-[1.7]'>
                Because health education is not just about acquiring knowledge; it is about using that knowledge to save lives.
              </p>
            </div>
          </Reveal>
        </div>

        {/* the cream wash starts halfway down the photo and carries on into mission and vision */}
        <div className='relative mt-14 sm:mt-20'>
          <div aria-hidden className='absolute inset-x-0 top-1/2 bottom-0 bg-cream/20' />
          <div className='container-site relative'>
            <Reveal className='relative aspect-[4/3] overflow-hidden rounded-3xl border border-rule bg-paper md:shadow-image sm:aspect-[21/9]'>
              {PHOTO_SRC ? (
                <Image
                  src={PHOTO_SRC}
                  alt='Health Custodians Club members together'
                  fill
                  sizes='(min-width: 1440px) 1376px, 88vw'
                  className='object-cover'
                />
              ) : (
                <div className='absolute inset-0 flex flex-col items-center justify-center gap-3'>
                  <ImageIcon className='size-10 text-muted' aria-hidden />
                  <span className='font-mono text-label uppercase text-muted'>
                    Photo to come
                  </span>
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      <section className='bg-cream/20'>
        <div className='container-site grid gap-14 pt-12 pb-20 sm:py-24 md:grid-cols-2 md:gap-16'>
          <Reveal>
            <p className='font-body tracking-widest uppercase text-muted text-xl font-extrabold'>Our mission</p>
            {/* <h2 className='mt-4 font-body text-h3 font-semibold text-ink'>
              Healthier communities, served by better-prepared health students.
            </h2> */}
            <p className='mt-3 md:mt-5 font-body text-base md:text-md text-ink/70 leading-[1.7]'>
              We help members discover and pursue their aspirations. We work to
              reduce the burden of disease in Africa through education, outreach
              and advocacy. We develop disciplined, purpose-driven leaders. We make
              health information simple enough for anyone to use. We build a
              culture of research and evidence-based advocacy. And we connect
              students, professionals, researchers and other stakeholders so they
              can work together.
            </p>
          </Reveal>

          <Reveal index={1}>
            <p className='font-body tracking-widest uppercase text-muted text-xl font-extrabold'>Our vision</p>
            {/* <h2 className='mt-4 font-body text-h3 font-semibold text-ink'>
              A leading hub for the next generation of health professionals.
            </h2> */}
            <p className='mt-3 md:mt-5 font-body text-base md:text-md text-ink/70 leading-[1.7]'>
              To develop health students with the practical, leadership,
              communication, research and interpersonal skills that go beyond the
              university curriculum, so they excel in their careers, serve
              communities well and help improve health outcomes.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
