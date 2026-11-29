import type { ComponentType } from 'react'
import {
  Megaphone,
  Compass,
  Languages,
  Microscope,
  Stethoscope,
  GraduationCap,
} from 'lucide-react'
import { Reveal } from '@/components/ui/reveal'
import { Button } from '../ui/buttons'

type Skill = {
  title: string
  description: string
  Icon: ComponentType<{ className?: string }>
}

const skills: Skill[] = [
  {
    title: 'Communication',
    Icon: Megaphone,
    description:
      'Building effective communication skills for clear and confident health education.',
  },
  {
    title: 'Leadership',
    Icon: Compass,
    description:
      'Developing leadership skills, confidence, and the ability to lead teams effectively.',
  },
  {
    title: 'Local languages',
    Icon: Languages,
    description:
      'Learning local languages and health-related expressions to communicate effectively with communities.',
  },
  {
    title: 'Research methods',
    Icon: Microscope,
    description:
      'Practical training in research design, data collection, analysis, and interpretation.',
  },
  {
    title: 'Disease studies',
    Icon: Stethoscope,
    description:
      'Understanding prevalent diseases across Ghana and exploring ways to reduce their burden.',
  },
  {
    title: 'Mentorship',
    Icon: GraduationCap,
    description:
      'Guidance from senior members and visiting health professionals.',
  },
]

export function BeyondTheCurriculum() {
  return (
    <section id='beyond-the-curriculum' className='bg-cream/20'>
      <div className='container-site py-24 sm:py-32'>
        <Reveal>
          <h2 className='heading-section text-ink'>
            Beyond the curriculum
          </h2>
          <p className='mt-6 md:mt-8 max-w-[var(--container-prose)] font-body text-base md:text-md text-ink/70'>
            A health degree teaches the science; HCC equips you with the leadership, research, and communication skills to turn that knowledge into meaningful community impact.
          </p>
        </Reveal>

        <ul className='mt-14 md:mt-22 grid grid-cols-1 gap-x-18 gap-y-16 sm:grid-cols-2 lg:grid-cols-3'>
          {skills.map(({ title, Icon, description }, i) => (
            // stagger by column so each row of three settles left to right
            <Reveal key={title} as='li' index={i % 3} className='flex gap-4'>
              {/* <span className='flex size-10 shrink-0 items-center justify-center rounded-md bg-ink text-paper'>
                <Icon className='size-5' aria-hidden />
              </span> */}
              <div className='flex flex-col gap-2'>
                <h3 className='font-body text-md md:text-lg font-semibold text-ink'>
                  {title}
                </h3>
                <p className='font-body text-base md:text-md text-ink/70 leading-[1.6em]'>{description}</p>
              </div>
            </Reveal>
          ))}
        </ul>
        
        <div className='mt-8 md:mt-16'>
          <Button href='/programs' variant='link' arrow>
            Explore our programs
          </Button>
        </div>
      </div>

    </section>
  )
}
