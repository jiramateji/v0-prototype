'use client'

import { Moon, Zap, Footprints, ChevronRight, TrendingDown, AlertCircle, ArrowRight } from 'lucide-react'
import type { Screen } from '@/lib/vitality-types'

interface Props { onNavigate: (s: Screen) => void }

const metricCards = [
  {
    icon: Moon,
    label: 'Sleep',
    value: '5h 40m',
    target: '7–9h',
    status: 'low',
    color: 'bg-wellness-sky/50 text-wellness-teal',
    dot: 'bg-wellness-gold',
    note: 'Below your 7h target',
  },
  {
    icon: Zap,
    label: 'Recovery',
    value: '62%',
    target: '>70%',
    status: 'moderate',
    color: 'bg-wellness-blush/50 text-wellness-slate',
    dot: 'bg-wellness-gold',
    note: 'Moderate — take it easy',
  },
  {
    icon: Footprints,
    label: 'Activity',
    value: '4,200',
    target: '8,000 steps',
    status: 'low',
    color: 'bg-secondary text-primary',
    dot: 'bg-wellness-teal',
    note: 'Below weekly target',
  },
]

const attentionItems = [
  {
    icon: Moon,
    text: 'Your sleep has averaged 5.9h this week — 1h below your target.',
    color: 'text-wellness-teal',
    bg: 'bg-wellness-sky/50',
  },
  {
    icon: TrendingDown,
    text: 'Recovery score has trended down three days in a row.',
    color: 'text-wellness-gold',
    bg: 'bg-wellness-sand',
  },
  {
    icon: AlertCircle,
    text: 'Activity is 47% below your weekly movement goal.',
    color: 'text-wellness-slate',
    bg: 'bg-wellness-blush/50',
  },
]

const suggestions = [
  { label: 'Wind down by 10pm tonight', tag: 'Sleep', cta: 'Set reminder' },
  { label: 'Try a gentle recovery session', tag: 'Recovery', cta: 'Explore' },
  { label: 'Take a light 20-minute walk today', tag: 'Activity', cta: 'Find walks' },
]

export default function HomeScreen({ onNavigate }: Props) {
  const now = new Date()
  const hour = now.getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  return (
    <div className="pb-24 pt-2">
      {/* Header */}
      <div className="px-5 pt-12 pb-4 flex items-start justify-between">
        <div>
          <p className="text-muted-foreground text-sm">{greeting}</p>
          <h1 className="text-[1.75rem] text-foreground tracking-[0.02em] leading-tight" style={{ fontFamily: 'var(--font-italiana)' }}>Sophie</h1>
        </div>
        <button
          onClick={() => onNavigate('profile')}
          aria-label="View profile"
          className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center transition-all duration-200 active:scale-90 active:bg-primary/25"
        >
          <span className="font-semibold text-primary text-sm">S</span>
        </button>
      </div>

      {/* Wellness Score Card */}
      <div className="mx-5 mb-5">
        <div className="rounded-3xl bg-primary p-6 text-white">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-white/70 text-xs font-medium uppercase tracking-wider mb-1">Today&apos;s Readiness</p>
              <div className="flex items-end gap-2">
                <span className="font-serif text-5xl font-medium">58</span>
                <span className="text-white/60 text-sm mb-2">/ 100</span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs bg-white/15 rounded-full px-3 py-1 font-medium">Moderate</span>
            </div>
          </div>

          {/* Score bar */}
          <div className="h-2 bg-white/20 rounded-full overflow-hidden mb-3">
            <div className="h-full bg-white rounded-full w-[58%] transition-all duration-700" />
          </div>

          <p className="text-white/75 text-sm leading-relaxed">
            Sleep and recovery are impacting your readiness today. A lighter day with intentional rest will serve you well.
          </p>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="px-5 mb-5">
        <div className="grid grid-cols-3 gap-3">
          {metricCards.map(({ icon: Icon, label, value, note, color, dot }) => (
            <button
              key={label}
              onClick={() => label === 'Sleep' ? onNavigate('insight') : undefined}
              className="rounded-2xl bg-card border border-border p-3 text-left active:scale-95 transition-transform"
            >
              <div className={`w-8 h-8 rounded-xl ${color} flex items-center justify-center mb-2`}>
                <Icon size={15} />
              </div>
              <p className="font-semibold text-foreground text-base leading-tight">{value}</p>
              <p className="text-[10px] text-muted-foreground mt-0.5 leading-snug">{label}</p>
              <div className="flex items-center gap-1 mt-2">
                <div className={`w-1.5 h-1.5 rounded-full ${dot}`} />
                <p className="text-[9px] text-muted-foreground leading-tight">{note}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* What needs attention */}
      <div className="px-5 mb-5">
        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          What needs attention today
        </h2>
        <div className="space-y-2">
          {attentionItems.map(({ icon: Icon, text, color, bg }) => (
            <div key={text} className="flex gap-3 p-3.5 rounded-2xl bg-card border border-border">
              <div className={`mt-0.5 w-7 h-7 rounded-xl ${bg} flex items-center justify-center shrink-0`}>
                <Icon size={13} className={color} />
              </div>
              <p className="text-sm text-foreground leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Suggested actions */}
      <div className="px-5 mb-5">
        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Suggested for today
        </h2>
        <div className="space-y-2">
          {suggestions.map(({ label, tag, cta }) => (
            <div key={label} className="flex items-center gap-3 p-3.5 rounded-2xl bg-card border border-border">
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{label}</p>
                <span className="text-[10px] font-medium text-primary bg-primary/10 rounded-full px-2 py-0.5 mt-1 inline-block">
                  {tag}
                </span>
              </div>
              <button
                onClick={() => onNavigate('activities')}
                className="text-xs font-semibold text-primary flex items-center gap-1 shrink-0"
              >
                {cta} <ArrowRight size={12} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Quick nav to insight */}
      <div className="px-5">
        <button
          onClick={() => onNavigate('insight')}
          className="w-full flex items-center justify-between p-4 rounded-2xl bg-card border border-border"
        >
          <div>
            <p className="text-sm font-medium text-foreground">View Sleep Insight</p>
            <p className="text-xs text-muted-foreground">See what&apos;s affecting your rest</p>
          </div>
          <ChevronRight size={18} className="text-muted-foreground" />
        </button>
      </div>
    </div>
  )
}
