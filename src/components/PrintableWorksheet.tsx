import type { SubjectArea, GradeBand, WeekConfig } from '../data/lessonPlans'
import type { WorksheetQuestion } from '../data/questions'

const SUBJECT_DISPLAY: Record<SubjectArea, string> = {
  math: 'Math',
  ela: 'ELA',
  science: 'Science',
  'social-studies': 'Social Studies',
}

const LETTER_LABELS = ['A', 'B', 'C', 'D']

interface PrintableWorksheetProps {
  weekConfig: WeekConfig
  gradeBand: GradeBand
  subject: SubjectArea
  questions: WorksheetQuestion[]
}

export function PrintableWorksheet({ weekConfig, gradeBand, subject, questions }: PrintableWorksheetProps) {
  return (
    <div className="printable-worksheet">
      {/* Worksheet header */}
      <div style={{
        textAlign: 'center',
        borderBottom: '2px solid #333',
        paddingBottom: '0.5rem',
        marginBottom: '1rem',
      }}>
        <h1 style={{
          fontSize: '1.5rem',
          fontWeight: 700,
          margin: '0 0 0.25rem 0',
          fontFamily: 'Georgia, serif',
          color: '#000',
        }}>
          Athlete Domains — {weekConfig.label}
        </h1>
        <h2 style={{
          fontSize: '1.1rem',
          fontWeight: 600,
          margin: '0 0 0.5rem 0',
          fontFamily: 'Georgia, serif',
          color: '#333',
        }}>
          {SUBJECT_DISPLAY[subject]} Worksheet — Grade Band: {gradeBand}
        </h2>

        {/* Student info fields */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '0.9rem',
          fontFamily: 'Georgia, serif',
          color: '#000',
        }}>
          <span>Name: ___________________________</span>
          <span>Date: ________________</span>
          <span>Score: _____ / {questions.length}</span>
        </div>
      </div>

      {/* Instructions */}
      <p style={{
        fontSize: '0.85rem',
        fontStyle: 'italic',
        marginBottom: '1rem',
        fontFamily: 'Georgia, serif',
        color: '#333',
      }}>
        Directions: Choose the best answer for each question. Circle the letter of your choice.
      </p>

      {/* Questions */}
      {questions.map((q, idx) => (
        <div key={q.id} className="question-block" style={{
          marginBottom: '1rem',
          pageBreakInside: 'avoid',
        }}>
          {/* Reading passage (if present) */}
          {q.passage && (
            <div className="passage-box" style={{
              border: '1px solid #333',
              padding: '0.75rem',
              marginBottom: '0.5rem',
              borderRadius: '4px',
              fontFamily: 'Georgia, serif',
              fontSize: '0.85rem',
              lineHeight: 1.6,
              color: '#000',
              backgroundColor: '#f9f9f9',
            }}>
              <strong>Read the passage below:</strong>
              <p style={{ margin: '0.5rem 0 0 0', whiteSpace: 'pre-line' }}>{q.passage}</p>
            </div>
          )}

          {/* Question text */}
          <p style={{
            fontWeight: 600,
            fontSize: '0.95rem',
            marginBottom: '0.4rem',
            fontFamily: 'Georgia, serif',
            color: '#000',
          }}>
            {idx + 1}. {q.question}
          </p>

          {/* Answer choices */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '0.25rem 1.5rem',
            paddingLeft: '1.5rem',
            fontFamily: 'Georgia, serif',
            fontSize: '0.9rem',
            color: '#000',
          }}>
            {q.options.map((opt, oi) => (
              <div key={oi} style={{ display: 'flex', alignItems: 'baseline', gap: '0.4rem' }}>
                <span style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '1.3rem',
                  height: '1.3rem',
                  border: '1.5px solid #333',
                  borderRadius: '50%',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  flexShrink: 0,
                }}>
                  {LETTER_LABELS[oi]}
                </span>
                <span>{opt}</span>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Answer key on new page */}
      <div className="answer-key" style={{
        pageBreakBefore: 'always',
        borderTop: '2px solid #333',
        paddingTop: '1rem',
      }}>
        <h2 style={{
          fontSize: '1.2rem',
          fontWeight: 700,
          marginBottom: '0.75rem',
          fontFamily: 'Georgia, serif',
          color: '#000',
          textAlign: 'center',
        }}>
          Answer Key — {weekConfig.label} — {SUBJECT_DISPLAY[subject]} ({gradeBand})
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '0.5rem',
          fontFamily: 'Georgia, serif',
          fontSize: '0.9rem',
          color: '#000',
        }}>
          {questions.map((q, idx) => (
            <div key={q.id} style={{
              padding: '0.3rem 0.5rem',
              borderBottom: '1px solid #ddd',
            }}>
              <strong>{idx + 1}.</strong> {LETTER_LABELS[q.correctIndex]} — {q.options[q.correctIndex]}
              {q.explanation && (
                <div style={{ fontSize: '0.8rem', color: '#555', marginTop: '0.15rem' }}>
                  {q.explanation}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
