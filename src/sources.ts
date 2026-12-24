export type Job = {
  title: string; company: string; url: string; pay: string
  type: string; body: string; source: string
}

const plain = (html: string) =>
  new DOMParser().parseFromString(html, 'text/html').body.textContent ?? ''

async function get(url: string) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(String(res.status))
  return res.json()
}

async function himalayas(q: string): Promise<Job[]> {
  const data = await get(
    `https://himalayas.app/jobs/api/search?q=${q}&country=NG&seniority=Entry-level,Mid-level&sort=recent`,
  )
  return data.jobs.map((j: any) => ({
    title: j.title, company: j.companyName, url: j.applicationLink,
    pay: j.minSalary ? `${j.currency} ${j.minSalary} (${j.salaryPeriod})` : '',
    type: j.employmentType, body: plain(j.description), source: 'Himalayas',
  }))
}

async function jobicy(tag: string): Promise<Job[]> {
  const data = await get(`https://jobicy.com/api/v2/remote-jobs?count=100&tag=${tag}`)
  return data.jobs
    // keep only roles someone in Nigeria can apply for
    .filter((j: any) => /anywhere|worldwide|africa|emea|nigeria/i.test(j.jobGeo))
    .map((j: any) => {
      const min = j.salaryMin ?? j.annualSalaryMin
      return {
        title: plain(j.jobTitle), company: plain(j.companyName), url: j.url,
        pay: min ? `${j.salaryCurrency} ${min}` : '',
        type: [j.jobType].flat().join(', '), body: plain(j.jobDescription), source: 'Jobicy',
      }
    })
}

export async function searchAll() {
  const results = await Promise.allSettled([
    ...['react', 'frontend', 'javascript', 'next.js'].map(himalayas),
    ...['react', 'frontend', 'javascript'].map(jobicy),
  ])
  const jobs = results.flatMap((r) => (r.status === 'fulfilled' ? r.value : []))
  if (!jobs.length && results.some((r) => r.status === 'rejected')) throw new Error('Search failed')
  return [...new Map(jobs.map((j) => [`${j.title}|${j.company}`.toLowerCase(), j])).values()]
}
