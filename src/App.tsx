import { Routes, Route, NavLink, useLocation, Navigate, Link } from 'react-router-dom'
import { useTheme } from './theme'
import { curriculum, allLessons } from './curriculum'
import { LessonView } from './components/LessonView'
import { Landing } from './components/Landing'
import { ThemeSwitch } from './components/ThemeSwitch'

export default function App() {
  const { mode, setMode } = useTheme()
  const loc = useLocation()
  const flat = allLessons()
  const here = flat.find((l) => loc.pathname.includes(`/${l.chapter.slug}/${l.lesson.slug}`))

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="sidebar brand">
          <div className="logo">⌘</div>
          <div>
            <div className="title">AI Harness Viz</div>
            <div className="sub">interactive agent-harness tutorial</div>
          </div>
        </div>
        <nav className="sidebar scroll">
          {curriculum.map((c) => (
            <div className="chap-group" key={c.slug}>
              <div className="chap-name">{c.name}</div>
              {c.lessons.map((l) => (
                <NavLink
                  key={l.slug}
                  to={`/${c.slug}/${l.slug}`}
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                  <span className="num">{c.slug.slice(0, 1).toUpperCase()}</span>
                  <span>{l.title}</span>
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
        <div className="sidebar bottom">
          <ThemeSwitch mode={mode} setMode={setMode} />
        </div>
      </aside>

      <main className="main">
        <div className="topbar">
          <div className="crumb">
            <Link to="/">Home</Link>
            {here && (
              <>
                <span className="sep">/</span>
                <span>{here.chapter.name}</span>
                <span className="sep">/</span>
                <span className="current">{here.lesson.title}</span>
              </>
            )}
          </div>
        </div>

        <Routes>
          {flat.map(({ chapter, lesson, index }) => (
            <Route
              key={chapter.slug + lesson.slug}
              path={`/${chapter.slug}/${lesson.slug}`}
              element={<LessonView chapter={chapter} lesson={lesson} globalIndex={index} />}
            />
          ))}
          <Route path="/" element={<Landing />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}