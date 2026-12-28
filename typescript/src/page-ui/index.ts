// Registered with addBlockBehaviour(...BEHAVIOURS). Published sites load this file, so it must not import code that
// writes HTML.

import type { BlockBehaviour } from '@kribble/engine/page-ui'
import { detailsBehaviour } from '../details/details-behaviour.ts'
import { tabsBehaviour } from '../tabs/tabs-behaviour.ts'

export const BEHAVIOURS: BlockBehaviour[] = [tabsBehaviour, detailsBehaviour]
