import { useState, useCallback } from 'react'
import {
  CURRICULUM_SCHEDULE,
  getLessonPlan,
  getWeekLessonPlans,
  getWeekConfig,
  type GradeBand,
  type SubjectArea,
  type CurriculumWeekId,
} from '../data/lessonPlans'
import { getWorksheetQuestions } from '../data/questions'
import { PrintPortal } from './PrintPortal'
import { PrintableLessonPlan } from './PrintableLessonPlan'
import { PrintableWorksheet } from './PrintableWorksheet'
import { CurriculumOverview } from './CurriculumOverview'

// ─── Constants ───

const GRADE_BANDS: { band: GradeBand; label: string; ages: string }[] = [
  { band: 'K-2', label: 'K-2', ages: 'Ages 5-8' },
  { band: '3-5', label: '3-5', ages: 'Ages 8-11' },
  { band: '6-8', label: '6-8', ages: 'Ages 11-14' },
]

const SUBJECTS: { key: SubjectArea; label: string; icon: string; color: string }[] = [
  { key: 'math', label: 'Math', icon: '\u{1F4D0}', color: '#FF6B6B' },
  { key: 'ela', label: 'ELA', icon: '\u{1F4D6}', color: '#4ECDC4' },
  { key: 'science', label: 'Science', icon: '\u{1F52C}', color: '#F7C948' },
  { key: 'social-studies', label: 'Social Studies', icon: '\u{1F30D}', color: '#A18CD1' },
]

type PrintRequestType =
  | { kind: 'lesson-plan'; weekId: CurriculumWeekId; subject: SubjectArea }
  | { kind: 'worksheet'; weekId: CurriculumWeekId; subject: SubjectArea }
  | { kind: 'overview' }
  | { kind: 'week-bundle'; weekId: CurriculumWeekId }

export function TeacherResources() {
  const [gradeBand, setGradeBand] = useState<GradeBand>('K-2')
  const [expandedWeek, setExpandedWeek] = useState<CurriculumWeekId | null>(null)
  const [printRequest, setPrintRequest] = useState<PrintRequestType | null>(null)

  const handlePrintDone = useCallback(() => {
    setPrintRequest(null)
  }, [])

  const toggleWeek = (weekId: CurriculumWeekId) => {
    setExpandedWeek((prev) => (prev === weekId ? null : weekId))
  }

  return (
    <section id="teachers" className="relative z-10 py-20 px-6 section-gradient">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="text-5xl mb-4">{'\u{1F4DA}'}</div>
          <h2 className="gradient-text text-3xl md:text-5xl font-extrabold mb-3 inline-block">
            Teacher Resources
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
            Free, standards-aligned lesson plans and worksheets for every sport.
            Print directly from your browser — no downloads or sign-ups needed.
          </p>
        </div>

        {/* Grade Band Selector */}
        <div className="flex justify-center mb-10">
          <div className="glass-card p-2 inline-flex gap-2 rounded-full hover:transform-none">
            {GRADE_BANDS.map((g) => (
              <button
                key={g.band}
                onClick={() => setGradeBand(g.band)}
                className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all ${
                  gradeBand === g.band
                    ? 'bg-gradient-to-r from-[#FFD700] to-[#FF8E53] text-white shadow-lg'
                    : 'bg-transparent text-white/70 hover:bg-white/10'
                }`}
              >
                {g.label}
                <span className="hidden sm:inline text-xs font-normal ml-1 opacity-80">
                  · {g.ages}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Curriculum Overview Card */}
        <div className="glass-card p-6 md:p-8 mb-10 hover:transform-none text-center">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-left">
              <h3 className="text-xl font-bold mb-1">
                Full Curriculum Guide ({gradeBand})
              </h3>
              <p className="text-white/60 text-sm">
                Complete scope &amp; sequence, standards alignment, and implementation guide
              </p>
            </div>
            <button
              onClick={() => setPrintRequest({ kind: 'overview' })}
              className="glow-btn !py-2.5 !px-6 !text-sm whitespace-nowrap"
            >
              Download Curriculum Guide
            </button>
          </div>
        </div>

        {/* Week Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {CURRICULUM_SCHEDULE.map((week) => (
            <WeekCard
              key={week.id}
              weekId={week.id}
              weekNumber={week.weekNumber}
              sport={week.sport}
              label={week.label}
              color={week.color}
              emoji={week.emoji}
              gradeBand={gradeBand}
              expanded={expandedWeek === week.id}
              onToggle={() => toggleWeek(week.id)}
              onPrint={(req) => setPrintRequest(req)}
            />
          ))}
        </div>

        {/* Stats */}
        <div className="text-center text-white/50 text-sm font-medium">
          72 Lesson Plans · 72 Worksheets · 6 Sports · 3 Grade Bands · All Free
        </div>
      </div>

      {/* Print Portal */}
      <PrintPortal active={printRequest !== null} onDone={handlePrintDone}>
        {printRequest && <PrintContent request={printRequest} gradeBand={gradeBand} />}
      </PrintPortal>
    </section>
  )
}

// ─── Week Card ───

interface WeekCardProps {
  weekId: CurriculumWeekId
  weekNumber: number
  sport: string
  label: string
  color: string
  emoji: string
  gradeBand: GradeBand
  expanded: boolean
  onToggle: () => void
  onPrint: (req: PrintRequestType) => void
}

function WeekCard({
  weekId, label, color, emoji,
  expanded, onToggle, onPrint,
}: WeekCardProps) {
  return (
    <div
      className="glass-card overflow-hidden hover:transform-none"
      style={{ borderLeft: `4px solid ${color}` }}
    >
      {/* Collapsed header */}
      <div
        className="p-5 cursor-pointer flex items-center justify-between"
        onClick={onToggle}
      >
        <div className="flex items-center gap-3">
          <span className="text-3xl">{emoji}</span>
          <div>
            <div className="font-bold text-sm">{label}</div>
            <div className="text-white/50 text-xs">4 subjects · 8 resources</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={(e) => {
              e.stopPropagation()
              onPrint({ kind: 'week-bundle', weekId })
            }}
            className="download-btn-small text-white/80 hover:text-white"
          >
            Week Bundle
          </button>
          <svg
            className={`w-5 h-5 text-white/50 transition-transform ${expanded ? 'rotate-180' : ''}`}
            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {/* Expanded: Subject rows */}
      {expanded && (
        <div className="border-t border-white/10">
          {SUBJECTS.map((subj) => (
            <div
              key={subj.key}
              className="flex items-center justify-between px-5 py-3 border-b border-white/5 last:border-b-0"
            >
              <div className="flex items-center gap-2">
                <span className="text-lg">{subj.icon}</span>
                <span className="text-sm font-medium" style={{ color: subj.color }}>
                  {subj.label}
                </span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => onPrint({ kind: 'lesson-plan', weekId, subject: subj.key })}
                  className="download-btn-small text-white/70 hover:text-white"
                >
                  Lesson Plan
                </button>
                <button
                  onClick={() => onPrint({ kind: 'worksheet', weekId, subject: subj.key })}
                  className="download-btn-small text-white/70 hover:text-white"
                >
                  Worksheet
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ─── Print Content Router ───

function PrintContent({
  request,
  gradeBand,
}: {
  request: PrintRequestType
  gradeBand: GradeBand
}) {
  if (request.kind === 'overview') {
    return <CurriculumOverview gradeBand={gradeBand} />
  }

  if (request.kind === 'lesson-plan') {
    const lp = getLessonPlan(request.weekId, gradeBand, request.subject)
    if (!lp) return null
    const weekConfig = getWeekConfig(request.weekId)
    return <PrintableLessonPlan lessonPlan={lp} weekColor={weekConfig.color} />
  }

  if (request.kind === 'worksheet') {
    const weekConfig = getWeekConfig(request.weekId)
    const questions = getWorksheetQuestions(request.weekId, gradeBand, request.subject)
    return (
      <PrintableWorksheet
        weekConfig={weekConfig}
        gradeBand={gradeBand}
        subject={request.subject}
        questions={questions}
      />
    )
  }

  if (request.kind === 'week-bundle') {
    const weekConfig = getWeekConfig(request.weekId)
    const lessonPlans = getWeekLessonPlans(request.weekId, gradeBand)

    return (
      <div>
        {/* Print all 4 lesson plans */}
        {lessonPlans.map((lp) => (
          <div key={`${lp.subject}-lp`} style={{ pageBreakAfter: 'always' }}>
            <PrintableLessonPlan lessonPlan={lp} weekColor={weekConfig.color} />
          </div>
        ))}
        {/* Print all 4 worksheets */}
        {SUBJECTS.map((subj) => {
          const questions = getWorksheetQuestions(request.weekId, gradeBand, subj.key)
          return (
            <div key={`${subj.key}-ws`} style={{ pageBreakAfter: 'always' }}>
              <PrintableWorksheet
                weekConfig={weekConfig}
                gradeBand={gradeBand}
                subject={subj.key}
                questions={questions}
              />
            </div>
          )
        })}
      </div>
    )
  }

  return null
}
