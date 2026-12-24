// Runs inside the job page, so it must not use anything from outside itself
export function readPage() {
  const root = document.querySelector('main') ?? document.body
  const all = root.innerText
  const title = document.querySelector('h1')?.innerText.trim()
  const start = title ? all.indexOf(title) : -1
  const job = start > -1 ? all.slice(start) : all
  return job.split(/similar jobs|related jobs|stay updated/i)[0]
}
