import { Button } from '@/components/ui/buttons'
import { Reveal } from '@/components/ui/reveal'
import {
  medicinePharmacyAcademicRequirement,
  programmes,
  standardAcademicRequirement,
} from '@/lib/config/application'

const listed = programmes.filter((p) => p !== 'Other health-related')

export function MembershipIntro() {
  return (
    <section id='eligibility' className='bg-paper'>
      <div className='container-site grid gap-14 pt-1.5 pb-16 md:pt-14 md:pb-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20'>
        <Reveal className='flex flex-col items-start lg:self-start'>
          <h1 className='heading-section text-ink'>
            For health students who want to do more than pass exams.
          </h1>
          <p className='mt-6 md:mt-8 max-w-[var(--container-prose)] font-body text-base md:text-xl text-ink/70 leading-[1.7]'>
            Members train together for two years in communication, leadership, languages and research, then take
            what they learn to schools, markets and rural communities. Applications open with each cohort.
          </p>
          <div className='mt-7 md:mt-10'>
            <Button href='/membership/apply' variant='secondary' className='px-8 py-3.5 md:px-9 md:py-4 text-ink shadow-sm' arrow>
              Apply to join
            </Button>
          </div>
        </Reveal>

        <Reveal index={1}>
          <h2 className='font-body font-bold text-lg md:text-2xl text-muted'>Eligibility</h2>
          <div className='mt-4 md:mt-3 flex flex-col gap-4 font-body text-base md:text-xl text-ink/80 leading-[1.7]'>
            <p>
              Membership is open to tertiary students in the health sciences who are in Level 200 or above.
              Applicants must have a minimum CGPA of {standardAcademicRequirement.cgpa.toFixed(2)}/4.00 or CWA of{' '}
              {standardAcademicRequirement.cwa.toFixed(2)} for programmes other than Medicine and Pharmacy, and{' '}
              {medicinePharmacyAcademicRequirement.cgpa.toFixed(2)}/4.00 CGPA or{' '}
              {medicinePharmacyAcademicRequirement.cwa.toFixed(2)} CWA for Medicine and Pharmacy.
            </p>
            <p>
              Health professionals cannot apply for membership at this stage, but are welcome as mentors and
              partners. Other health-related programmes are considered alongside those listed below; General
              Psychology is not eligible.
            </p>
          </div>

          <h3 className='mt-8 md:mt-14 font-body font-bold text-lg md:text-2xl text-muted'>Eligible programmes</h3>
          <ul className='mt-4 grid gap-x-6 gap-y-1 font-body text-base md:text-xl text-ink/80 sm:grid-cols-2'>
            {listed.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
