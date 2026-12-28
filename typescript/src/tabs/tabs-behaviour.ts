import type { BlockBehaviour } from '@kribble/engine/page-ui'

/** Stores the titles that the reader chose, the latest one last. Pages that open later show the same tabs. */
const STORAGE_KEY = 'tabs'
const MAX_CHOSEN_TITLES = 20

/** Switches every group that has a tab with the same title. */
export const tabsBehaviour: BlockBehaviour = {
  show(root) {
    for (const title of readChosenTitles()) showTab(root, title)
  },

  handleClick(event, root) {
    const button = (event.target as Element).closest<HTMLElement>('.tab-titles button')
    if (!button) return false

    const title = button.dataset.tab!
    const chosenTitles = [...readChosenTitles().filter((chosen) => chosen !== title), title]
    localStorage.setItem(STORAGE_KEY, JSON.stringify(chosenTitles.slice(-MAX_CHOSEN_TITLES)))
    showTab(root, title)
    return true
  },

  reveal(element, root) {
    if (element.matches('.tab')) showTab(root, getTabTitle(element))
  },
}

function readChosenTitles() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') as string[]
}

function showTab(root: ParentNode, title: string) {
  for (const group of root.querySelectorAll('.tabs')) {
    const buttons = getTabButtons(group)
    const selectedIndex = buttons.findIndex((button) => button.dataset.tab === title)
    if (selectedIndex < 0) continue

    for (const [index, button] of buttons.entries()) {
      button.setAttribute('aria-selected', String(index === selectedIndex))
    }
    for (const [index, tab] of getTabs(group).entries()) {
      tab.hidden = index !== selectedIndex
    }
  }
}

function getTabTitle(tab: Element) {
  const group = tab.parentElement!
  const index = getTabs(group).indexOf(tab as HTMLElement)
  return getTabButtons(group)[index]!.dataset.tab!
}

// Excludes the buttons of nested groups.
function getTabButtons(group: Element) {
  return [...group.querySelectorAll<HTMLElement>(':scope > .tab-titles > button')]
}

function getTabs(group: Element) {
  return [...group.querySelectorAll<HTMLElement>(':scope > .tab')]
}
