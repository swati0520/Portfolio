import { useEffect, useState } from 'react'
import './GitHub.css'

export default function GitHub() {
  const [repositories, setRepositories] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    const controller = new AbortController()

    async function loadRepositories() {
      try {
        const response = await fetch(
          'https://api.github.com/users/swati0520/repos?sort=updated&per_page=6',
          { signal: controller.signal },
        )
        if (!response.ok) throw new Error('GitHub repository request failed')
        setRepositories(await response.json())
        setStatus('ready')
      } catch (error) {
        if (error.name !== 'AbortError') setStatus('error')
      }
    }

    loadRepositories()
    return () => controller.abort()
  }, [])

  return (
    <section className="section github" id="github" aria-labelledby="github-heading">
      <p className="eyebrow">OPEN SOURCE</p>
      <h2 id="github-heading">From my GitHub<span className="accent">.</span></h2>
      {status === 'loading' ? (
        <p role="status">Loading public repositories…</p>
      ) : status === 'error' ? (
        <p>Couldn’t load repositories right now. <a href="https://github.com/swati0520" target="_blank" rel="noopener noreferrer">Visit GitHub ↗</a></p>
      ) : repositories.length === 0 ? (
        <p>No public repositories found.</p>
      ) : (
        <div className="repo-grid">
          {repositories.map(repository => (
            <a className="repo" key={repository.id} href={repository.html_url} target="_blank" rel="noopener noreferrer">
              <b>{repository.name} ↗</b>
              {repository.description && <p>{repository.description}</p>}
              {(repository.language || Number.isFinite(repository.stargazers_count)) && (
                <small>
                  {repository.language && `${repository.language} · `}
                  {Number.isFinite(repository.stargazers_count) && `★ ${repository.stargazers_count}`}
                </small>
              )}
            </a>
          ))}
        </div>
      )}
    </section>
  )
}
