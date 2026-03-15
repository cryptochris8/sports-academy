import { CURRICULUM_SCHEDULE, type GradeBand, type SubjectArea } from '../data/lessonPlans'

const SUBJECT_DISPLAY: Record<SubjectArea, string> = {
  math: 'Math',
  ela: 'ELA',
  science: 'Science',
  'social-studies': 'Social Studies',
}

const SUBJECT_ICONS: Record<SubjectArea, string> = {
  math: '\u{1F4D0}',
  ela: '\u{1F4D6}',
  science: '\u{1F52C}',
  'social-studies': '\u{1F30D}',
}

const GRADE_BAND_DESCRIPTIONS: Record<GradeBand, string> = {
  'K-2': 'Kindergarten through 2nd Grade (Ages 5-8)',
  '3-5': '3rd through 5th Grade (Ages 8-11)',
  '6-8': '6th through 8th Grade (Ages 11-14)',
}

const SUBJECTS: SubjectArea[] = ['math', 'ela', 'science', 'social-studies']

interface CurriculumOverviewProps {
  gradeBand: GradeBand
}

export function CurriculumOverview({ gradeBand }: CurriculumOverviewProps) {
  return (
    <div style={{ fontFamily: 'Georgia, serif', color: '#000', maxWidth: '8.5in' }}>
      {/* Cover Page */}
      <div style={{ textAlign: 'center', paddingTop: '2rem', paddingBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem' }}>
          Athlete Domains Sports Academy
        </h1>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 600, color: '#444', marginBottom: '0.5rem' }}>
          Curriculum Guide
        </h2>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 500, color: '#666', marginBottom: '1rem' }}>
          {GRADE_BAND_DESCRIPTIONS[gradeBand]}
        </h3>
        <div style={{ fontSize: '0.9rem', color: '#888' }}>
          6 Weeks &bull; 4 Subjects &bull; 24 Lesson Plans &bull; 24 Worksheets
        </div>
      </div>

      {/* Program Overview */}
      <div style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.2rem', borderBottom: '2px solid #333', paddingBottom: '0.25rem', marginBottom: '0.5rem' }}>
          Program Overview
        </h2>
        <p style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>
          The Athlete Domains curriculum integrates sports-based learning with core academic subjects over a 6-week cycle.
          Each week focuses on a different sport, with lesson plans and worksheets for Math, ELA, Science, and Social Studies
          that use the sport as context for grade-appropriate learning objectives. All lessons are standards-aligned (CCSS, NGSS, C3)
          and designed for 45-minute class periods.
        </p>
      </div>

      {/* Standards Alignment */}
      <div style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.2rem', borderBottom: '2px solid #333', paddingBottom: '0.25rem', marginBottom: '0.5rem' }}>
          Standards Alignment
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', fontSize: '0.85rem' }}>
          <div><strong>Math:</strong> Common Core State Standards (CCSS.MATH)</div>
          <div><strong>ELA:</strong> Common Core State Standards (CCSS.ELA-LITERACY)</div>
          <div><strong>Science:</strong> Next Generation Science Standards (NGSS)</div>
          <div><strong>Social Studies:</strong> College, Career, and Civic Life (C3) Framework</div>
        </div>
      </div>

      {/* Scope & Sequence Calendar */}
      <div style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.2rem', borderBottom: '2px solid #333', paddingBottom: '0.25rem', marginBottom: '0.5rem' }}>
          Scope &amp; Sequence
        </h2>

        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
          <thead>
            <tr>
              <th style={thStyle}>Week</th>
              <th style={thStyle}>Sport</th>
              {SUBJECTS.map((s) => (
                <th key={s} style={thStyle}>{SUBJECT_ICONS[s]} {SUBJECT_DISPLAY[s]}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CURRICULUM_SCHEDULE.map((week) => (
              <tr key={week.id}>
                <td style={{ ...tdStyle, fontWeight: 700 }}>{week.weekNumber}</td>
                <td style={tdStyle}>
                  <span>{week.emoji} {week.sport.charAt(0).toUpperCase() + week.sport.slice(1)}</span>
                </td>
                {SUBJECTS.map((s) => (
                  <td key={s} style={{ ...tdStyle, fontSize: '0.75rem' }}>
                    {getTopicShort(week.sport, gradeBand, s)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Implementation Guide */}
      <div style={{ marginBottom: '1.5rem', pageBreakBefore: 'always' }}>
        <h2 style={{ fontSize: '1.2rem', borderBottom: '2px solid #333', paddingBottom: '0.25rem', marginBottom: '0.5rem' }}>
          Implementation Guide
        </h2>
        <div style={{ fontSize: '0.85rem', lineHeight: 1.6 }}>
          <h3 style={{ fontSize: '1rem', marginBottom: '0.3rem' }}>Lesson Structure (45 minutes)</h3>
          <ul style={{ paddingLeft: '1.5rem', margin: '0 0 0.75rem 0' }}>
            <li><strong>Warm-Up (5 min):</strong> Engage students with a hands-on activity connecting the sport to the subject</li>
            <li><strong>Main Activity (20 min):</strong> Students play Athlete Domains and complete integrated learning tasks</li>
            <li><strong>Discussion (10 min):</strong> Teacher-facilitated conversation connecting gameplay to learning objectives</li>
            <li><strong>Assessment (10 min):</strong> Students complete the companion worksheet independently</li>
          </ul>

          <h3 style={{ fontSize: '1rem', marginBottom: '0.3rem' }}>Materials Needed</h3>
          <ul style={{ paddingLeft: '1.5rem', margin: '0 0 0.75rem 0' }}>
            <li>Computer or tablet with internet access (play.athletedomainsedu.com)</li>
            <li>Printed worksheets (available at athletedomainsedu.com)</li>
            <li>Pencils and scratch paper</li>
            <li>Optional: manipulatives, protractors, rulers as specified in individual lessons</li>
          </ul>

          <h3 style={{ fontSize: '1rem', marginBottom: '0.3rem' }}>Differentiation</h3>
          <p style={{ margin: '0 0 0.75rem 0' }}>
            Each lesson plan includes warm-up activities that can be modified for different skill levels.
            The game adapts difficulty automatically. Worksheets include 13 questions with a mastery threshold
            of 10/13 correct, allowing flexibility for students who need additional support.
          </p>
        </div>
      </div>

      {/* Footer */}
      <div style={{
        marginTop: '2rem',
        paddingTop: '0.5rem',
        borderTop: '1px solid #ccc',
        fontSize: '0.75rem',
        color: '#888',
        textAlign: 'center',
      }}>
        Athlete Domains Curriculum Guide — athletedomainsedu.com — Free for classroom use
      </div>
    </div>
  )
}

const thStyle: React.CSSProperties = {
  borderBottom: '2px solid #333',
  padding: '0.4rem',
  textAlign: 'left',
  fontWeight: 700,
}

const tdStyle: React.CSSProperties = {
  borderBottom: '1px solid #ddd',
  padding: '0.4rem',
  verticalAlign: 'top',
}

// Short topic descriptions for the scope & sequence table
function getTopicShort(sport: string, gradeBand: GradeBand, subject: SubjectArea): string {
  const topics: Record<string, Record<GradeBand, Record<SubjectArea, string>>> = {
    football: {
      'K-2': { math: 'Counting & Addition', ela: 'Sight Words', science: 'Push & Pull', 'social-studies': 'Teamwork & Rules' },
      '3-5': { math: 'Fractions & Yards', ela: 'Narrative Writing', science: 'Projectile Motion', 'social-studies': 'US Geography' },
      '6-8': { math: 'Statistics & Probability', ela: 'Persuasive Writing', science: 'Newton\'s Laws', 'social-studies': 'Economics' },
    },
    basketball: {
      'K-2': { math: 'Counting Baskets', ela: 'Reading Stories', science: 'Bouncing Balls', 'social-studies': 'Cooperation' },
      '3-5': { math: 'Fractions & Stats', ela: 'Biographies', science: 'Force & Energy', 'social-studies': 'NBA Geography' },
      '6-8': { math: 'Ratios & Rates', ela: 'Rhetoric & Arguments', science: 'Biomechanics', 'social-studies': 'Sports Business' },
    },
    soccer: {
      'K-2': { math: 'Counting Goals', ela: 'Teamwork Stories', science: 'Push & Pull', 'social-studies': 'Global Game' },
      '3-5': { math: 'Fractions & Decimals', ela: 'Personal Narratives', science: 'Force & Motion', 'social-studies': 'World Cup Geography' },
      '6-8': { math: 'Proportional Reasoning', ela: 'Argumentative Writing', science: 'Biomechanics & Energy', 'social-studies': 'Global Politics' },
    },
    archery: {
      'K-2': { math: 'Target Counting', ela: 'Adventure Stories', science: 'How Arrows Fly', 'social-studies': 'Archery History' },
      '3-5': { math: 'Angles & Geometry', ela: 'Literary Legends', science: 'Energy Transfer', 'social-studies': 'Cultural Evolution' },
      '6-8': { math: 'Parabolic Trajectories', ela: 'Symbolism & Metaphor', science: 'Materials Science', 'social-studies': 'Empires & Warfare' },
    },
    bowling: {
      'K-2': { math: 'Pin Counting', ela: 'Sequence & Retell', science: 'Rolling Forces', 'social-studies': 'Rules & Fair Play' },
      '3-5': { math: 'Scoring & Patterns', ela: 'Idioms & Info Text', science: 'Friction & Energy', 'social-studies': 'Ancient History' },
      '6-8': { math: 'Probability & Data', ela: 'Personal Essays', science: 'Rotational Motion', 'social-studies': 'American Culture' },
    },
    minigolf: {
      'K-2': { math: 'Stroke Counting', ela: 'Story Retelling', science: 'Push & Roll', 'social-studies': 'Sportsmanship' },
      '3-5': { math: 'Angles & Reflections', ela: 'Descriptive Writing', science: 'Friction & Motion', 'social-studies': 'Local Economy' },
      '6-8': { math: 'Coordinate Geometry', ela: 'Persuasive Proposals', science: 'Energy Conservation', 'social-studies': 'Landscape Architecture' },
    },
  }
  return topics[sport]?.[gradeBand]?.[subject] ?? ''
}
