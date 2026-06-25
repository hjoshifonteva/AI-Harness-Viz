/** Curriculum: chapters -> lessons. Each lesson slug routes to /:chapter/:lesson. */

export interface LessonMeta {
  slug: string
  title: string
  blurb: string
  /** React.lazy component key, resolved in LessonView. */
  component: string
}

export interface Chapter {
  slug: string
  name: string
  lessons: LessonMeta[]
}

export const curriculum: Chapter[] = [
  {
    slug: 'agent-loop',
    name: 'The Agent Loop',
    lessons: [
      {
        slug: 'what-is-a-harness',
        title: 'What is an agent harness?',
        blurb: 'A loop around a model that decides, acts, and reacts.',
        component: 'WhatIsHarness',
      },
      {
        slug: 'the-loop',
        title: 'The core loop: think → act → observe',
        blurb: 'Step through a single reasoning cycle.',
        component: 'AgentLoop',
      },
    ],
  },
  {
    slug: 'context',
    name: 'Context & Memory',
    lessons: [
      {
        slug: 'context-window',
        title: 'The context window fills up',
        blurb: 'Watch tokens accumulate until summarization.',
        component: 'ContextWindow',
      },
      {
        slug: 'summarization',
        title: 'Compaction & summarization',
        blurb: 'How the harness folds older turns.',
        component: 'Summarization',
      },
    ],
  },
  {
    slug: 'tools',
    name: 'Tool Use',
    lessons: [
      {
        slug: 'tool-calls',
        title: 'Tool calls & results',
        blurb: 'A model request returns structured tool calls.',
        component: 'ToolCalls',
      },
      {
        slug: 'permissions',
        title: 'Permissions & approval',
        blurb: 'The harness gates dangerous actions.',
        component: 'Permissions',
      },
    ],
  },
  {
    slug: 'hooks',
    name: 'Hooks',
    lessons: [
      {
        slug: 'lifecycle-hooks',
        title: 'Lifecycle hooks: PreTool / PostTool / Stop',
        blurb: 'User code that runs at harness checkpoints.',
        component: 'Hooks',
      },
    ],
  },
  {
    slug: 'commands',
    name: 'Commands & Skills',
    lessons: [
      {
        slug: 'slash-and-skills',
        title: 'Slash commands & skills',
        blurb: 'Reusable templated invocations.',
        component: 'Commands',
      },
    ],
  },
  {
    slug: 'subagents',
    name: 'Subagents',
    lessons: [
      {
        slug: 'delegation',
        title: 'Delegating to subagents',
        blurb: 'Spawning isolated contexts for parallel work.',
        component: 'Subagents',
      },
    ],
  },
  {
    slug: 'persistent-memory',
    name: 'Persistent Memory',
    lessons: [
      {
        slug: 'memory-files',
        title: 'Memory files outlast the session',
        blurb: 'Writing facts to disk for next time.',
        component: 'Memory',
      },
    ],
  },
  {
    slug: 'mcp',
    name: 'MCP',
    lessons: [
      {
        slug: 'model-context-protocol',
        title: 'Model Context Protocol',
        blurb: 'A standard way to plug in external tools/resources.',
        component: 'Mcp',
      },
    ],
  },
]

export function allLessons() {
  const out: { chapter: Chapter; lesson: LessonMeta; index: number }[] = []
  let index = 0
  for (const chapter of curriculum) {
    for (const lesson of chapter.lessons) {
      out.push({ chapter, lesson, index })
      index++
    }
  }
  return out
}

export function findLesson(chapterSlug: string, lessonSlug: string) {
  return allLessons().find(
    (l) => l.chapter.slug === chapterSlug && l.lesson.slug === lessonSlug,
  )
}