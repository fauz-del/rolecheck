/// <reference types="chrome" />
import { useEffect, useState } from 'react'
import { judge } from './ruleFilter'
import { searchAll, type Job } from './sources'
import { saveJob } from './saveJob'

type Found = Omit<Job, 'body'> & { verdict: string }

export default function FindJobs() {
  const [jobs, setJobs] = useState<Found[]>([])
  const [status, setStatus] = useState('')

  useEffect(() => {
    chrome.storage.local.get('found').then((d) => {
      if (Array.isArray(d.found)) setJobs(d.found as Found[])
    })
  }, [])

  async function find() {
    setStatus('Searching...')
    try {
      const all = await searchAll()
      const matches = all
        .map(({ body, ...j }) => {
          // The "$ 1" tells the salary rule that pay is listed, in any currency
          const { verdict } = judge(`${j.title}\nRemote\n${j.pay && '$ 1'}\n${body}`)
          return { ...j, verdict }
        })
        .filter((j) => j.verdict !== 'Skip')
        .sort((a, b) => Number(b.verdict === 'Good fit') - Number(a.verdict === 'Good fit'))

      setJobs(matches)
      await chrome.storage.local.set({ found: matches })
      setStatus(`${matches.length} matches from ${all.length} jobs`)
    } catch {
      setStatus('Search failed. Try again later.')
    }
  }

  return (
    <section>
      <button onClick={find}>Find jobs</button>
      <p role="status">{status}</p>
      <ul>
        {jobs.map((j) => (
          <li key={j.url} data-verdict={j.verdict}>
            <a href={j.url} target="_blank" rel="noreferrer">{j.title}</a>
            {j.company} · {j.type} {j.pay && `· ${j.pay}`} · {j.verdict} · via {j.source} <button className="save" onClick={() => saveJob(j)}>Save</button>
          </li>
        ))}
      </ul>
      <p>
        Jobs from <a href="https://himalayas.app" target="_blank" rel="noreferrer">Himalayas</a>
        {' and '}<a href="https://jobicy.com" target="_blank" rel="noreferrer">Jobicy</a>
      </p>
    </section>
  )
}

