import { useState } from 'react'
import App from './App'
import FindJobs from './FindJobs'
import CheckJob from './CheckJob'
import Shortlist from './Shortlist'

const TABS = ['Find', 'Check', 'Shortlist', 'Resume']

export default function Panel() {
  const [tab, setTab] = useState('Find')
  return (
    <>
      <header>
        <h1>RoleCheck</h1>
        <nav>
          {TABS.map((t) => (
            <button key={t} aria-pressed={tab === t} onClick={() => setTab(t)}>{t}</button>
          ))}
        </nav>
      </header>
      <div id="find" hidden={tab !== 'Find'}><FindJobs /></div>
      <div id="check" hidden={tab !== 'Check'}><CheckJob /></div>
      <div id="shortlist" hidden={tab !== 'Shortlist'}><section><Shortlist current={null} /></section></div>
      <div id="resume-tab" hidden={tab !== 'Resume'}><App /></div>
    </>
  )
}
