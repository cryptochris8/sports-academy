import type { LessonPlan, SubjectArea } from '../data/lessonPlans'

const SUBJECT_DISPLAY: Record<SubjectArea, string> = {
  math: 'Math',
  ela: 'ELA',
  science: 'Science',
  'social-studies': 'Social Studies',
}

const SPORT_LABELS: Record<string, string> = {
  football: 'Football',
  basketball: 'Basketball',
  soccer: 'Soccer',
  archery: 'Archery',
  bowling: 'Bowling',
  minigolf: 'Minigolf',
}

interface PrintableLessonPlanProps {
  lessonPlan: LessonPlan
  weekColor: string
}

export function PrintableLessonPlan({ lessonPlan, weekColor }: PrintableLessonPlanProps) {
  const lp = lessonPlan

  return (
    <div className="printable-lesson-plan" style={{ fontFamily: 'Georgia, serif', color: '#000' }}>
      {/* Header with sport-themed color bar */}
      <div style={{
        borderBottom: `3px solid ${weekColor}`,
        paddingBottom: '0.5rem',
        marginBottom: '1rem',
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          marginBottom: '0.25rem',
        }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', color: '#666' }}>
            Athlete Domains — Teacher Lesson Plan
          </span>
          <span style={{ fontSize: '0.8rem', color: '#666' }}>
            {lp.durationMinutes} minutes
          </span>
        </div>
        <h1 style={{ fontSize: '1.4rem', fontWeight: 700, margin: '0 0 0.25rem 0' }}>
          {lp.title}
        </h1>
        <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.85rem', color: '#444' }}>
          <span><strong>Sport:</strong> {SPORT_LABELS[lp.sport]}</span>
          <span><strong>Grade Band:</strong> {lp.gradeBand}</span>
          <span><strong>Subject:</strong> {SUBJECT_DISPLAY[lp.subject]}</span>
          <span><strong>Week:</strong> {lp.weekId.replace('week-', '')}</span>
        </div>
      </div>

      <LPSection title="Learning Objective">
        <p style={{ margin: 0 }}>{lp.objective}</p>
      </LPSection>

      <LPSection title="Standards Alignment">
        <ul style={{ margin: 0, paddingLeft: '1.5rem' }}>
          {lp.standards.map((std, i) => (
            <li key={i} style={{ fontSize: '0.85rem', marginBottom: '0.2rem' }}>{std}</li>
          ))}
        </ul>
      </LPSection>

      <LPSection title="Warm-Up (5 minutes)">
        <p style={{ margin: 0 }}>{lp.warmUp}</p>
      </LPSection>

      <LPSection title="Main Activity (20 minutes)">
        <p style={{ margin: 0 }}>{lp.mainActivity}</p>
      </LPSection>

      <LPSection title="Sport Connection">
        <p style={{ margin: 0 }}>{lp.sportConnection}</p>
      </LPSection>

      <LPSection title="Assessment">
        <p style={{ margin: 0 }}>{lp.assessment}</p>
      </LPSection>

      <div style={{
        marginTop: '1.5rem',
        paddingTop: '0.5rem',
        borderTop: '1px solid #ccc',
        fontSize: '0.75rem',
        color: '#888',
        textAlign: 'center',
      }}>
        Athlete Domains Curriculum — Generated for classroom use — athletedomainsedu.com
      </div>
    </div>
  )
}

function LPSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: '0.75rem' }}>
      <h3 style={{
        fontSize: '0.95rem',
        fontWeight: 700,
        margin: '0 0 0.3rem 0',
        borderBottom: '1px solid #ddd',
        paddingBottom: '0.15rem',
        textTransform: 'uppercase',
        letterSpacing: '0.03em',
        color: '#222',
      }}>
        {title}
      </h3>
      <div style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>
        {children}
      </div>
    </div>
  )
}
