import { getPlainText, type MarkdownBlockDefinition, type PrintList } from '@kribble/engine/blocks'
import { parseCards } from './parse-cards.ts'

/** The engine's page.css has the styles, because the landing page of a site has cards too. */
export const cards: MarkdownBlockDefinition = {
  kind: 'markdown',
  name: 'cards',
  snippet: 'cards\n- [${1:Title}](${2:page.md}): ${3:Description}$0\n:::',

  check(block) {
    return parseCards(block) ? undefined : 'Cards are a list with a link in each item.'
  },

  toHtml(block, html) {
    const cards = parseCards(block)
    if (!cards) return html.writeNodes(block.children)

    const links = cards.map(({ from, link, image, description }) => {
      const picture = image ? html.writeImage(image) : ''
      const text = description ? `<span>${html.escape(description)}</span>` : ''
      const content = `${picture}<strong>${html.escape(getPlainText(link))}</strong>${text}`
      return `<a class="card" href="${html.escapeAddress(link.address)}"${html.lineMark(from)}>${content}</a>`
    })
    return `<div class="cards"${html.lineMark(block.from)}>${links.join('')}</div>`
  },

  toPrint(block, print) {
    const cards = parseCards(block)
    if (!cards) return print.addNodes(block.children)

    const list: PrintList = { isOrdered: false, start: 0, isTasks: false }
    for (const { link, image, description } of cards) {
      const runs = print.addAddress([{ text: getPlainText(link), isBold: true }], link.address)
      if (description) runs.push({ text: ': ' + description })
      print.add({ type: 'list-item', runs, level: 0, list })
      if (image) print.addIndented(() => print.addPicture(image))
    }
  },
}
