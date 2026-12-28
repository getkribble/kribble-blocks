import { getPlainText, type MarkdownBlockDefinition } from '@kribble/engine/blocks'

export const tabs: MarkdownBlockDefinition = {
  kind: 'markdown',
  name: 'tabs',
  hasParts: true,
  snippet: 'tabs\n### ${1:First}\n$2\n\n### ${3:Second}\n$0\n:::',

  toHtml({ from, parts }, html) {
    const titles = parts.map(({ heading }, index) => {
      const title = html.escape(getPlainText(heading))
      const attributes = `type="button" role="tab" aria-selected="${index === 0}" data-tab="${title}"`
      return `<button ${attributes}>${html.writeInlines(heading.children)}</button>`
    })
    const contents = parts.map(({ heading, children }, index) => {
      const hidden = index > 0 ? ' hidden' : ''
      const attributes = `role="tabpanel" id="${html.createId(heading)}"${html.lineMark(heading.from)}${hidden}`
      return `<div class="tab" ${attributes}>${html.writeNodes(children)}</div>`
    })
    const titleBar = `<div class="tab-titles" role="tablist">${titles.join('')}</div>`
    return `<div class="tabs"${html.lineMark(from)}>${titleBar}${contents.join('')}</div>`
  },
}
