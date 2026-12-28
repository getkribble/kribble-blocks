// A program registers the blocks with the engine once, before it reads a page:
//
//   addBlocks(BLOCKS)
//
// page-ui/ has the styles and the behaviour in a browser.

import type { BlockDefinition } from '@kribble/engine/blocks'
import { cards } from './cards/cards.ts'
import { chart } from './chart/chart.ts'
import { details } from './details/details.ts'
import { diagram } from './diagram/diagram.ts'
import { fileTree } from './file-tree/file-tree.ts'
import { steps } from './steps/steps.ts'
import { tabs } from './tabs/tabs.ts'

export { cards, chart, details, diagram, fileTree, steps, tabs }

export const BLOCKS: BlockDefinition[] = [tabs, steps, cards, details, fileTree, diagram, chart]
