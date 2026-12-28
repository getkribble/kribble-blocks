import {
  addBlocks,
  drawPicture,
  getCodeColours,
  getProblems,
  loadLanguages,
  parsePage,
  renderHtml,
  toPrintDocument,
} from '@kribble/engine'
import { beforeAll, describe, expect, test } from 'vitest'
import { BLOCKS } from '../src/index.ts'

beforeAll(() => addBlocks(BLOCKS))

describe('blocks become HTML', () => {
  test.each([
    [
      'tabs',
      ':::tabs\n### A **b**\none\n\n### B\ntwo\n:::',
      '<div class="tabs"><div class="tab-titles" role="tablist"><button type="button" role="tab" aria-selected="true" data-tab="A b">A <strong>b</strong></button><button type="button" role="tab" aria-selected="false" data-tab="B">B</button></div><div class="tab" role="tabpanel" id="a-b"><p>one</p></div><div class="tab" role="tabpanel" id="b" hidden><p>two</p></div></div>',
    ],
    [
      'steps, with smaller headings in them',
      ':::steps\n## A\n### Inside\n:::',
      '<ol class="steps"><li id="a"><p class="step-title">A</p><h3 id="inside">Inside</h3></li></ol>',
    ],
    [
      'blocks in blocks',
      ':::steps\n### A\n:::details More\ntext\n:::\n### B\nlast\n:::',
      '<ol class="steps"><li id="a"><p class="step-title">A</p><details><summary>More</summary><p>text</p></details></li><li id="b"><p class="step-title">B</p><p>last</p></li></ol>',
    ],
    [
      'cards',
      ':::cards\n- [Quests](quests.md): Set *up*\n  ![Board](_assets/q.png)\n- [Other](o.md)\n:::',
      '<div class="cards"><a class="card" href="quests.md"><img src="_assets/q.png" alt="Board" loading="lazy"><strong>Quests</strong><span>Set up</span></a><a class="card" href="o.md"><strong>Other</strong></a></div>',
    ],
    ['cards that are none', ':::cards\ntext\n:::', '<p>text</p>'],
    ['details without a title', ':::details\ntext\n:::', '<details><summary>Details</summary><p>text</p></details>'],
    [
      'a file tree',
      '```file-tree\na/\n  <b>.md\n```',
      '<div class="file-tree"><div class="folder" style="--depth:0">a</div><div class="file" style="--depth:1">&lt;b&gt;.md</div></div>',
    ],
  ])('%s', (_, text, html) => {
    expect(renderHtml(parsePage(text))).toBe(html)
  })
})

test.each([
  [':::tabs\n### A\na\n### B\n:::', 'div:1 div:2 p:3 div:4'],
  [':::steps\n### A\na\n:::\n:::details T\nb\n:::', 'ol:1 li:2 p:3 details:5 p:6'],
  [':::cards\n- [A](a.md): x\n  ![](b.png)\n- [B](b.md)\n:::', 'div:1 a:2 a:4'],
  ['```file-tree\na\n```\n```chart\nbar\nA: 1\n```', 'div:1 figure:4'],
])('elements say which line they are from: %j', (text, marks) => {
  const html = renderHtml(parsePage(text), { hasLineMarks: true })
  const found = [...html.matchAll(/<(\w+)[^>]* data-line="(\d+)"/g)].map(([, tag, line]) => `${tag}:${line}`)
  expect(found.join(' ')).toBe(marks)
})

test.each([
  [':::cards\n- none\n:::', 1, 'a list with a link'],
  [':::tabs os\n### A\n:::', 1, "can't have a title"],
  [':::magic\n:::', 1, 'The blocks are tabs, steps, cards and details.'],
  ['```chart\nbar\nA: q\n```', 3, 'Chart: '],
  ['```diagram\nA [cylindr]\n```', 2, 'Diagram: '],
])('%j has a problem in line %i', (text, line, message) => {
  expect(getProblems(parsePage(`# T\n\n${text}`))).toEqual([{ line: line + 2, message: expect.stringContaining(message) as string }])
})

describe('a document has the blocks without anything to click on', () => {
  function print(text: string) {
    return toPrintDocument(parsePage(text), 'a.md').blocks
  }

  test('steps have their numbers', () => {
    expect(print(':::steps\n### A\none\n### B\n:::')).toMatchObject([
      { type: 'block-title', runs: [{ text: '1. ' }, { text: 'A' }], id: 'a' },
      { type: 'text', indent: 1 },
      { type: 'block-title', runs: [{ text: '2. ' }, { text: 'B' }] },
    ])
  })

  test('cards are a list, and lead only to websites', () => {
    expect(print(':::cards\n- [A](a.md): x\n  ![p](p.png)\n- [B](https://b.hu)\n:::')).toEqual([
      { type: 'list-item', runs: [{ text: 'A', isBold: true }, { text: ': x' }], level: 0, list: expect.anything() as object, indent: 0 },
      { type: 'picture', picture: { path: 'p.png', description: 'p' }, indent: 1 },
      { type: 'list-item', runs: [{ text: 'B', isBold: true, address: 'https://b.hu' }], level: 0, list: expect.anything() as object, indent: 0 },
    ])
  })

  test('details are open, and tabs are below each other', () => {
    expect(print(':::details\nx\n:::')).toMatchObject([{ type: 'block-title', runs: [{ text: 'Details' }] }, { type: 'text', indent: 1 }])
    expect(print(':::tabs\n### A\n### B\n:::')).toMatchObject([{ runs: [{ text: 'A' }] }, { runs: [{ text: 'B' }] }])
  })

  test('drawings are pictures', () => {
    expect(print('```chart\nbar\nA: 1\n```')).toMatchObject([{ picture: { description: 'Chart', svg: expect.stringMatching(/^<svg/) as string } }])
  })
})

test('drawings have the size and the colours that they are asked for', () => {
  const picture = drawPicture({ language: 'diagram', name: 'sequence', text: 'A -> B: x' }, 'dark')
  expect(picture.svg).toContain(`width="${picture.width}" height="${picture.height}"`)
  const chart = { language: 'chart', name: '', text: 'bar\nA: 1' }
  expect(drawPicture(chart, 'dark').svg).not.toBe(drawPicture(chart, 'light').svg)
})

describe('the text of drawings has colours', () => {
  beforeAll(() => loadLanguages(['diagram', 'chart']))

  // Each colour is shown as class:text.
  test.each([
    [
      '```diagram\ndirection: right\n"A: 1" [person] -> B: asks "x # y" # why\nlane C:\n  B -> #1\n```',
      'string:right|string:"A: 1"|number:[person]|string:asks "x # y" |comment:# why|keyword:lane',
    ],
    ['```diagram sequence\nalt ok\n  A -> B: 1\n```', 'keyword:alt|string:1'],
    [
      '```chart\nBars stacked # why\ntitle: "Q1 # final"\nJan 2026: 820, -2.5\n```',
      'keyword:Bars stacked |comment:# why|keyword:title|string: "Q1 # final"|number:2026|number:820|number:-2.5',
    ],
  ])('%j', (text, colours) => {
    const found = getCodeColours(parsePage(text), { from: 0, to: text.length })
      .map((colour) => `${colour.class.replace('code-', '')}:${text.slice(colour.from, colour.to)}`)
    expect(found.join('|')).toBe(colours)
  })
})
