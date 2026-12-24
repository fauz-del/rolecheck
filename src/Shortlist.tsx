/// <reference types="chrome" />
import { useEffect, useState } from 'react'
import { saveJob, type Saved } from './saveJob'

type Job = { url: string; text: string; verdict: string; type: string }
const STATUSES = ['Saved', 'Applied', 'Interview', 'Offer', 'Rejected']

export default function Shortlist({ current }: { current: Job | null }) {
  const [jobs, setJobs] = useState<Saved[]>([])

  useEffect(() => {
    const load = () =>
      chrome.storage.local.get('saved').then((d) => {
        if (Array.isArray(d.saved)) setJobs(d.saved as Saved[])
      })
    load()
    chrome.storage.onChanged.addListener(load)
    return () => chrome.storage.onChanged.removeListener(load)
  }, [])

  const update = (next: Saved[]) => chrome.storage.local.set({ saved: next })

  return (
    <>
      {current && (
        <button onClick={() => saveJob({ ...current, title: current.text.split('\n')[0] })}>
          Save to shortlist
        </button>
      )}
      <h2>Shortlist ({jobs.length})</h2>
      <ul>
        {jobs.map((j) => (
          <li key={j.url} data-verdict={j.verdict}>
            <a href={j.url} target="_blank" rel="noreferrer">{j.title}</a>
            {j.verdict}, {j.type}{' '}
            <select
              aria-label="Application status"
              value={j.status ?? 'Saved'}
              onChange={(e) => update(jobs.map((x) => (x.url === j.url ? { ...x, status: e.target.value } : x)))}
            >
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>{' '}
            <button onClick={() => update(jobs.filter((x) => x.url !== j.url))}>Remove</button>
          </li>
        ))}
      </ul>
    </>
  )
}
