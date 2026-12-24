import { createRoot } from 'react-dom/client'
import App from './App'
import FindJobs from './FindJobs'
import CheckJob from './CheckJob'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <>
    <App />
    <FindJobs />
    <CheckJob />
  </>,
)
