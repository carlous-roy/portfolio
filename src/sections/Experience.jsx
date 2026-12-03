import PropTypes from 'prop-types'
import Reveal from '../components/Reveal'
import { BulletList, H2, Label, TONE_CLASS } from '../components/Primitives'
import { EMPLOYERS } from '../content/experience'

const TITLE_WEIGHT = ['font-bold', 'font-semibold', 'font-medium']

// The path through an employer's titles, newest first. Decorative: the roles
// themselves follow as headings. Shown only where there was a promotion.
function TitlePath({ roles }) {
  if (roles.length < 2) return null
  return (
    <>
      <p className="hidden sm:flex items-center gap-3 flex-wrap mb-8 m-0" aria-hidden="true">
        {roles.map((role, i) => (
          <span key={role.title}>
            {i > 0 && <span className="text-mu"> ← </span>}
            <span className={`text-lg ${TITLE_WEIGHT[i]} ${TONE_CLASS[role.tone]}`}>
              {role.title}
            </span>
          </span>
        ))}
      </p>
      <p className="flex sm:hidden flex-col gap-2 mb-8 m-0" aria-hidden="true">
        {roles.map((role, i) => (
          <span key={role.title} className="flex items-center gap-2">
            {i > 0 && <span className="text-[10px] text-mu">↑</span>}
            <span className={`text-base ${TITLE_WEIGHT[i]} ${TONE_CLASS[role.tone]}`}>
              {role.title}
            </span>
          </span>
        ))}
      </p>
    </>
  )
}

function Employer({ job, first }) {
  return (
    <div className={first ? '' : 'mt-20'}>
      <Reveal>
        {first && <Label>Experience</Label>}
        <H2>
          {job.employer}
          {job.client && <span className="font-normal text-mu"> → {job.client}</span>}{' '}
          <span className="font-normal text-[0.45em] text-mu">({job.note})</span>
        </H2>
        <p className="font-mono text-sm mt-3 mb-10 text-mu">
          {job.unit ? `${job.unit} · ${job.period}` : job.period}
        </p>
      </Reveal>
      <Reveal delay={0.1}>
        <TitlePath roles={job.roles} />
      </Reveal>
      {job.roles.map((role, i) => (
        <Reveal key={role.title} delay={0.15 + i * 0.05}>
          <div className={i < job.roles.length - 1 ? 'mb-8' : ''}>
            <div className="flex justify-between flex-wrap gap-2 mb-3">
              <h3 className={`text-base font-semibold m-0 ${TONE_CLASS[role.tone]}`}>
                {role.title}
              </h3>
              <span className="font-mono text-xs text-mu">{role.period}</span>
            </div>
            <BulletList items={role.bullets} dot={role.dot} />
          </div>
        </Reveal>
      ))}
    </div>
  )
}

const ROLE = PropTypes.shape({
  title: PropTypes.string.isRequired,
  period: PropTypes.string.isRequired,
  tone: PropTypes.oneOf(['tx', 'su', 'mu']).isRequired,
  dot: PropTypes.number.isRequired,
  bullets: PropTypes.arrayOf(PropTypes.string).isRequired,
})

TitlePath.propTypes = {
  roles: PropTypes.arrayOf(ROLE).isRequired,
}

Employer.propTypes = {
  job: PropTypes.shape({
    employer: PropTypes.string.isRequired,
    client: PropTypes.string,
    unit: PropTypes.string,
    note: PropTypes.string.isRequired,
    period: PropTypes.string.isRequired,
    roles: PropTypes.arrayOf(ROLE).isRequired,
  }).isRequired,
  first: PropTypes.bool.isRequired,
}

export default function Experience() {
  return (
    <section
      id="experience"
      className="min-h-[80vh] flex items-center py-28 px-[clamp(24px,6vw,80px)]"
    >
      <div className="max-w-[900px] mx-auto w-full">
        {EMPLOYERS.map((job, i) => (
          <Employer key={job.employer} job={job} first={i === 0} />
        ))}
      </div>
    </section>
  )
}
