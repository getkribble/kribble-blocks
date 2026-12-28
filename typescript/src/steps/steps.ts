import type { MarkdownBlockDefinition } from '@kribble/engine/blocks'

export const steps: MarkdownBlockDefinition = {
  kind: 'markdown',
  name: 'steps',
  hasParts: true,
  snippet: 'steps\n### ${1:First}\n$2\n\n### ${3:Second}\n$0\n:::',

  toHtml({ from, parts }, html) {
    const items = parts.map(({ heading, children }) => {
      const title = `<p class="step-title">${html.writeInlines(heading.children)}</p>`
      return `<li id="${html.createId(heading)}"${html.lineMark(heading.from)}>${title}${html.writeNodes(children)}</li>`
    })
    return `<ol class="steps"${html.lineMark(from)}>${items.join('')}</ol>`
  },

  toPrint({ parts }, print) {
    for (const [index, { heading, children }] of parts.entries()) {
      print.addTitled([{ text: `${index + 1}. ` }, ...print.getRuns(heading.children)], children, heading)
    }
  },
}
