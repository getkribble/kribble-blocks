import type { Block, MarkdownBlockDefinition } from '@kribble/engine/blocks'

const DEFAULT_TITLE = 'Details'

export const details: MarkdownBlockDefinition = {
  kind: 'markdown',
  name: 'details',
  hasTitle: true,
  snippet: 'details ${1:Title}\n$0\n:::',

  toHtml(block, html) {
    const title = html.escape(getTitle(block))
    return `<details${html.lineMark(block.from)}><summary>${title}</summary>${html.writeNodes(block.children)}</details>`
  },

  toPrint(block, print) {
    print.addTitled([{ text: getTitle(block) }], block.children)
  },
}

function getTitle({ title }: Block) {
  return title || DEFAULT_TITLE
}
