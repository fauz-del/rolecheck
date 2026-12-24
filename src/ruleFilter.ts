export function judge(text: string) {
  const skip: string[] = []
  const check: string[] = []
  const title = text.split('\n')[0]

  // Ignores warnings such as "never pay a registration fee"
  const has = (re: RegExp) => {
    const m = re.exec(text)
    return !!m && !/\b(no|not|never)\b[^.\n]{0,30}$/i.test(text.slice(0, m.index))
  }

  if (has(/unpaid|commission[- ](only|based)/i)) skip.push('Unpaid or commission-only')
  if (has(/(registration|application|training) fee/i)) skip.push('Mentions a fee, check who pays it')
  if (/senior|lead|principal/i.test(title)) skip.push('Senior-level title')
  if (has(/(US|USA|EU|UK|Europe)[- ]only|must (be based|reside) in (the )?(US|UK|EU|Europe|United)/i))
    skip.push('Limited to another country')

  const exp =
    text.match(/Experience Length:\s*(\d+)/i) ??
    text.match(/(\d+)\s*\+?\s*years?[^.\n]{0,30}experience/i)
  const years = exp ? Number(exp[1]) : 0
  if (years >= 3) skip.push(`Asks for ${years} years`)
  else if (years >= 1) check.push(`Asks for ${years} year(s)`)

  if (!/(NGN|₦|\$|USD)\s?\d/.test(text)) check.push('No salary listed')
  if (!/react|next\.?js|javascript|tailwind/i.test(text)) skip.push('None of your main skills mentioned')
  const extra = text.match(/laravel|php|angular|vue|full[- ]?stack/i)
  if (extra) check.push(`Also involves ${extra[0]}`)
  if (!/lagos|remote/i.test(text)) check.push('Not listed as Lagos or remote')

  const type = text.match(/full[- ]time|part[- ]time|contract|internship|freelance/i)?.[0] ?? 'Type not stated'
  const verdict = skip.length ? 'Skip' : check.length ? 'Check carefully' : 'Good fit'

  return { verdict, type, reasons: [...skip, ...check] }
}


