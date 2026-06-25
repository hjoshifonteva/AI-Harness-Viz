import { Suspense, lazy } from 'react'
import type { ComponentType, LazyExoticComponent } from 'react'
import { Link } from 'react-router-dom'
import { allLessons } from '../curriculum'
import type { Chapter, LessonMeta } from '../curriculum'

interface Props {
  chapter: Chapter
  lesson: LessonMeta
  globalIndex: number
}

const registry: Record<string, LazyExoticComponent<ComponentType>> = {}

function load(name: string) {
  if (!registry[name]) {
    registry[name] = lazy(() => import(`./lessons/${name}.tsx`))
  }
  return registry[name]
}

export function LessonView({ chapter, lesson, globalIndex }: Props) {
  const Comp = load(lesson.component)
  const flat = allLessons()
  const prev = globalIndex > 0 ? flat[globalIndex - 1] : null
  const next = globalIndex < flat.length - 1 ? flat[globalIndex + 1] : null

  return (
    <div className="content">
      <Suspense fallback={<div style={{ padding: 40, color: 'var(--text-dim)' }}>Loading…</div>}>
        <div className="lesson-h-wrap">
          <div className="lesson-eyebrow scalar">{String(globalIndex + 1).padStart(2, '0')} · {chapter.name}</div>
          <h1 className="lesson-h">{lesson.title}</h1>
          <p className="lesson-sub">{lesson.blurb}</p>
        </div>
        <Comp />
      </Suspense>

      <div className="pager">
        {prev ? (
          <Link to={`/${prev.chapter.slug}/${prev.lesson.slug}`}>
            <div className="dir">← Previous</div>
            <div className="ttl">{prev.lesson.title}</div>
          </Link>
        ) : <span />}
        {next ? (
          <Link to={`/${next.chapter.slug}/${next.lesson.slug}`} style={{ textAlign: 'right' }}>
            <div className="dir">Next →</div>
            <div className="ttl">{next.lesson.title}</div>
          </Link>
        ) : <span />}
      </div>
    </div>
  )
}