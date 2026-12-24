/// <reference types="chrome" />
import { useEffect, useState } from 'react'

export default function App() {
  const [resume, setResume] = useState('')
  const [status, setStatus] = useState('')

  // Load the saved resume when the panel opens
  useEffect(() => {
    chrome.storage.local.get('resume').then((data) => {
      if (typeof data.resume === 'string') setResume(data.resume)
    })
  }, [])

  async function save() {
    await chrome.storage.local.set({ resume })
    setStatus('Saved')
  }

  return (
    <main>
      <h1>RoleCheck</h1>
      <label htmlFor="resume">Your resume</label>
      <textarea
        id="resume"
        rows={16}
        value={resume}
        placeholder="Paste your resume text here"
        onChange={(e) => {
          setResume(e.target.value)
          setStatus('')
        }}
      />
      <button onClick={save} disabled={!resume.trim()}>Save resume</button>
      <p role="status">{status}</p>
    </main>
  )
}
