import type { BlockBehaviour } from '@kribble/engine/page-ui'

/** Browsers open and close <details> themselves. */
export const detailsBehaviour: BlockBehaviour = {
  reveal(element) {
    if (element instanceof HTMLDetailsElement) element.open = true
  },
}
