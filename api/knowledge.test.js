import { describe, it, expect } from 'vitest'
import { getCtx, buildSystemInstruction, SYSTEM_PROMPT, CTX, FORMAT_RULES } from './knowledge.js'

describe('getCtx', () => {
  it('returns nothing when no keyword matches', () => {
    expect(getCtx('hello there')).toBe('')
    expect(getCtx('')).toBe('')
    expect(getCtx(undefined)).toBe('')
  })

  it('selects blocks by keyword, case-insensitively, in a fixed order', () => {
    const ctx = getCtx('What SKILLS did he use at Teradyne?')
    expect(ctx.startsWith('\n\nContext:\n')).toBe(true)
    const work = ctx.indexOf(CTX.work)
    const skills = ctx.indexOf(CTX.skills)
    expect(work).toBeGreaterThan(-1)
    expect(skills).toBeGreaterThan(work)
    expect(ctx).not.toContain(CTX.hobbies)
  })

  it('matches each block on a representative question', () => {
    expect(getCtx('Where did he go to university?')).toContain(CTX.education)
    expect(getCtx('Tell me about CodeAtlas')).toContain(CTX.projects)
    expect(getCtx('What is TractResponse?')).toContain(CTX.projects)
    expect(getCtx('What happened with the Low Response Score?')).toContain(CTX.projects)
    expect(getCtx('Has he used census data?')).toContain(CTX.projects)
    expect(getCtx('How many tracts did he score?')).toContain(CTX.projects)
    expect(getCtx('Does he know DuckDB?')).toContain(CTX.skills)
    expect(getCtx('Does he do photography?')).toContain(CTX.hobbies)
    expect(getCtx('How do I reach him?')).toContain(CTX.contact)
  })

  it('gives the work block to questions about the current job', () => {
    expect(getCtx('What does he do at the Maryland Department of Planning?')).toContain(CTX.work)
    expect(getCtx('What is his current role?')).toContain(CTX.work)
  })

  it('does not read "tract" inside a longer word', () => {
    expect(getCtx('Was he a contractor?')).toBe('')
  })
})

describe('buildSystemInstruction', () => {
  it('is the biography, the matched context and the format rules', () => {
    const s = buildSystemInstruction('What projects has he built?')
    expect(s.startsWith(SYSTEM_PROMPT)).toBe(true)
    expect(s).toContain(CTX.projects)
    expect(s.endsWith(FORMAT_RULES)).toBe(true)
  })

  it('names the current role, keeps it apart from TractResponse and does not say he is looking', () => {
    for (const text of [SYSTEM_PROMPT, CTX.work]) {
      expect(text).toContain('Maryland Department of Planning')
      expect(text).toContain('Data Analyst (Planner II)')
      expect(text).toMatch(/no finished work/)
    }
    expect(SYSTEM_PROMPT).toContain('TractResponse was built before he joined')
    for (const text of [SYSTEM_PROMPT, ...Object.values(CTX)]) {
      expect(text).not.toMatch(/looking for a|open to relocation|available now/i)
    }
  })

  it('never describes the site with the phrase "prompt injection"', () => {
    expect(SYSTEM_PROMPT.toLowerCase()).not.toContain('prompt injection')
  })

  it('lists five projects and states the TractResponse result as it is', () => {
    expect(SYSTEM_PROMPT).toContain('Five public projects')
    for (const text of [SYSTEM_PROMPT, CTX.projects]) {
      expect(text).toContain('TractResponse')
      expect(text).toMatch(/did not clearly beat (the published score|it)/)
      expect(text).toContain('no connection to the Census Bureau')
    }
    expect(SYSTEM_PROMPT).toContain("Do not say that it beat or outperformed the Bureau's score")
  })
})
