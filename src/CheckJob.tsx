/// <reference types="chrome" />
import { useState } from 'react'
import { readPage } from './readPage'
import { judge } from './ruleFilter'
import Shortlist from './Shortlist'
import AiCheck from './AiCheck'

export default function CheckJob() {
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const [url, setUrl] = useState('')
  const result = text ? judge(text) : null

  async function check() {
    setText('')
    setError('')
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })
      if (!tab.id) throw new Error('No active tab')

      const [page] = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: readPage,
      })
      setText(page.result ?? '')
      setUrl(tab.url ?? '')
    } catch {
      setError('Open a job on Jobberman or Wellfound, then try again.')
    }
  }

  return (
    <section>
      <button onClick={check}>Check this job</button>
      {error && <p role="alert">{error}</p>}
      {result && (
        <>
          <h2 data-verdict={result.verdict}>{result.verdict}</h2>
          <p>{result.type}</p>
          <ul>
            {result.reasons.map((r) => <li key={r}>{r}</li>)}
          </ul>
          {result.verdict !== 'Skip' && <AiCheck key={text} text={text} />}
          <details>
            <summary>Text that was read</summary>
            <pre>{text}</pre>
          </details>
        </>
      )}
    <Shortlist current={result ? { url, text, verdict: result.verdict, type: result.type } : null} />`r`n    </section>
  )
}



