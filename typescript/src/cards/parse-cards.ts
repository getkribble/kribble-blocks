import { type AnyNode, type Block, getChildren, type Image, type Link, type ListItem } from '@kribble/engine/blocks'

export interface Card {
  from: number
  link: Link
  image?: Image
  description: string
}

/** Undefined when the block isn't a list with a link in every item. */
export function parseCards(block: Block): Card[] | undefined {
  const cards: Card[] = []
  for (const node of block.children) {
    if (node.type !== 'list') return undefined
    for (const item of node.items) {
      const card = parseCard(item)
      if (!card) return undefined
      cards.push(card)
    }
  }
  return cards.length > 0 ? cards : undefined
}

/** Uses the first link and the first image. The text around them is the description. */
function parseCard(item: ListItem): Card | undefined {
  let link: Link | undefined
  let image: Image | undefined
  let text = ''

  function read(node: AnyNode) {
    if (node.type === 'image') {
      image ??= node
    } else if (node.type === 'link' && !node.isBare && !link) {
      link = node
      if (node.children[0]?.type === 'image') image = node.children[0]
    } else if (node.type === 'line-break') {
      text += ' '
    } else if ('text' in node) {
      text += node.text
    } else {
      getChildren(node).forEach(read)
    }
  }

  read(item)
  return link && { from: item.from, link, image, description: text.trim().replace(/^:/, '').trim() }
}
