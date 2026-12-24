/// <reference types="chrome" />
export type Saved = { url: string; title: string; verdict: string; type: string; status?: string }

export async function saveJob({ url, title, verdict, type }: Saved) {
  const { saved } = await chrome.storage.local.get('saved')
  const list = Array.isArray(saved) ? (saved as Saved[]) : []
  const status = list.find((j) => j.url === url)?.status
  await chrome.storage.local.set({
    saved: [{ url, title, verdict, type, status }, ...list.filter((j) => j.url !== url)],
  })
}
