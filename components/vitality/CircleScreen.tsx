'use client'

import { ChevronRight, Plus } from 'lucide-react'
import type { Screen } from '@/lib/vitality-types'

interface Props { onNavigate: (s: Screen) => void }

const circles = [
  {
    name: 'Close Friends',
    members: [
      { name: 'Anna K',   initials: 'AK', color: 'bg-wellness-blush text-wellness-slate' },
      { name: 'James T',  initials: 'JT', color: 'bg-wellness-sky/70 text-wellness-teal' },
      { name: 'Mia L',    initials: 'ML', color: 'bg-secondary text-primary' },
      { name: 'Tom R',    initials: 'TR', color: 'bg-wellness-sand text-wellness-teal' },
    ],
    count: 4,
    activity: 'Anna completed 7,200 steps',
    activityTime: '2h ago',
  },
  {
    name: 'Office Wellness',
    members: [
      { name: 'Priya M',  initials: 'PM', color: 'bg-wellness-sky/70 text-wellness-teal' },
      { name: 'David N',  initials: 'DN', color: 'bg-secondary text-primary' },
      { name: 'Sarah O',  initials: 'SO', color: 'bg-wellness-blush text-wellness-slate' },
    ],
    count: 11,
    activity: '3 members joined Breathwork Session',
    activityTime: 'Yesterday',
  },
  {
    name: 'Weekend Reset',
    members: [
      { name: 'James T',  initials: 'JT', color: 'bg-wellness-sky/70 text-wellness-teal' },
      { name: 'Lena F',   initials: 'LF', color: 'bg-wellness-sand text-wellness-teal' },
      { name: 'Ben C',    initials: 'BC', color: 'bg-secondary text-primary' },
    ],
    count: 7,
    activity: '3 friends attending Sunday Recovery Walk',
    activityTime: 'Sunday 9am',
  },
]

const feed = [
  { who: 'Anna K',  initials: 'AK', color: 'bg-wellness-blush text-wellness-slate',   text: 'completed 7,200 steps today',           time: '2h ago',   tag: 'Activity' },
  { who: 'James T', initials: 'JT', color: 'bg-wellness-sky/70 text-wellness-teal',   text: 'joined the Breathwork Session tonight',  time: '4h ago',   tag: 'Recovery' },
  { who: 'Mia L',   initials: 'ML', color: 'bg-secondary text-primary',               text: 'logged 7.5h sleep last night',           time: 'Yesterday', tag: 'Sleep' },
  { who: 'Priya M', initials: 'PM', color: 'bg-wellness-sky/70 text-wellness-teal',   text: 'shared a healthy meal prep tip',         time: 'Yesterday', tag: 'Nutrition' },
  { who: 'Circle',  initials: '↗', color: 'bg-primary text-white',               text: '3 friends are joining Sunday Recovery Walk', time: 'Sunday', tag: 'Event' },
]

export default function CircleScreen({ onNavigate }: Props) {
  return (
    <div className="pb-24">
      {/* Header */}
      <div className="px-5 pt-14 pb-4 flex items-center justify-between">
        <div>
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Community</p>
          <h1 className="font-serif text-2xl font-medium text-foreground">My Circles</h1>
        </div>
        <button className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
          <Plus size={18} className="text-primary" />
        </button>
      </div>

      {/* Circles list */}
      <div className="px-5 space-y-3 mb-6">
        {circles.map(circle => (
          <button
            key={circle.name}
            onClick={() => onNavigate('circle-detail')}
            className="w-full text-left p-4 rounded-3xl bg-card border border-border active:scale-98 transition-transform"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h2 className="font-semibold text-foreground">{circle.name}</h2>
                <p className="text-xs text-muted-foreground">{circle.count} members</p>
              </div>
              <ChevronRight size={18} className="text-muted-foreground mt-0.5" />
            </div>

            {/* Avatar row */}
            <div className="flex -space-x-2 mb-3">
              {circle.members.slice(0, 4).map(m => (
                <div
                  key={m.name}
                  className={`w-8 h-8 rounded-full ${m.color} border-2 border-card flex items-center justify-center text-[10px] font-semibold`}
                  title={m.name}
                >
                  {m.initials}
                </div>
              ))}
              {circle.count > 4 && (
                <div className="w-8 h-8 rounded-full bg-muted border-2 border-card flex items-center justify-center text-[10px] font-medium text-muted-foreground">
                  +{circle.count - 4}
                </div>
              )}
            </div>

            {/* Latest activity */}
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              <p className="text-xs text-muted-foreground flex-1">{circle.activity}</p>
              <span className="text-[10px] text-muted-foreground">{circle.activityTime}</span>
            </div>
          </button>
        ))}

        {/* Create circle */}
        <button className="w-full flex items-center gap-3 p-4 rounded-3xl border-2 border-dashed border-border text-muted-foreground hover:border-primary/30 transition-colors">
          <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
            <Plus size={18} />
          </div>
          <div className="text-left">
            <p className="text-sm font-medium text-foreground">Create a new Circle</p>
            <p className="text-xs text-muted-foreground">Invite people you trust</p>
          </div>
        </button>
      </div>

      {/* Friend feed */}
      <div className="px-5">
        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Recent from your circles
        </h2>
        <div className="space-y-3">
          {feed.map((item, i) => (
            <div key={i} className="flex gap-3 p-3.5 rounded-2xl bg-card border border-border">
              <div className={`w-9 h-9 rounded-full ${item.color} flex items-center justify-center text-[11px] font-semibold shrink-0`}>
                {item.initials}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-1">
                  <span className="font-semibold text-sm text-foreground">{item.who}</span>
                  <span className="text-sm text-muted-foreground">{item.text}</span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] font-medium text-primary bg-primary/10 rounded-full px-2 py-0.5">{item.tag}</span>
                  <span className="text-[10px] text-muted-foreground">{item.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
