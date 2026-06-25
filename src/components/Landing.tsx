import { Link } from 'react-router-dom'
import { curriculum, allLessons } from '../curriculum'

export function Landing() {
  const lessons = allLessons()
  return (
    <div className="landing">
      <section className="hero">
        <span className="badge">an interactive tutorial</span>
        <h1>
          How an <span className="grad">AI agent harness</span> really works
        </h1>
        <p>
          A harness is the loop around a model that turns it into an agent: it feeds context,
          runs tools, observes results, persists memory, and repeats. Step through each mechanism,
          visually, no credentials required.
        </p>
        <Link className="cta" to={`/${lessons[0].chapter.slug}/${lessons[0].lesson.slug}`}>
          Start the loop →
        </Link>
      </section>

      <div className="feature-grid">
        {curriculum.map((c) => (
          <div className="feature" key={c.slug}>
            <div className="ic">{'{ }'}</div>
            <h3>{c.name}</h3>
            <p>{c.lessons[0].blurb}</p>
            <Link to={`/${c.slug}/${c.lessons[0].slug}`} style={{ fontSize: 13, fontWeight: 600 }}>
              open →
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}