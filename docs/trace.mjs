export function validate(rows) {
  if (!Array.isArray(rows) || !rows.length || rows.length > 100)
    throw Error("Provide 1–100 failed runs.")
  const ids = new Set()
  const safe = x => typeof x === 'string' && /^[a-z0-9_.-]{1,40}$/i.test(x)
  return rows.map((r,i) => {
    if (!safe(r?.id) || ids.has(r.id) || !Array.isArray(r.steps) ||
        !r.steps.length || r.steps.length > 24 || !r.steps.every(s =>
          Array.isArray(s) && s.length === 2 && s.every(safe)) ||
        r.steps.at(-1)[1] === 'ok') throw Error('Invalid run or duplicate ID at row '+(i+1))
    ids.add(r.id)
    return {id:r.id, steps:r.steps}
  })
}
export const terminal = r => r.steps.at(-1)[1]
export function baseline(rows) {
  return Object.values(Object.groupBy(rows, terminal))
}
