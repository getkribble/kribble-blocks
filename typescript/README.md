# @kribble/blocks

Tabs, steps, cards, details, file trees, diagrams and charts for [`@kribble/engine`](https://github.com/getkribble/kribble-engine). For browsers and Node.

```sh
npm install @kribble/engine @kribble/blocks
```

```ts
import { addBlocks, parsePage, renderHtml } from '@kribble/engine'
import { BLOCKS } from '@kribble/blocks'

addBlocks(BLOCKS) // once, when the program starts
renderHtml(parsePage(':::steps\n### Install\nRun it.\n:::'))
```

To use only some of them: `addBlocks([tabs, steps])`.

## Browser

Include the styles and register the interactive behaviour of the blocks:

```ts
import '@kribble/engine/page-ui/page.css'
import '@kribble/blocks/page-ui/blocks.css'
import { addBlockBehaviour } from '@kribble/engine/page-ui'
import { BEHAVIOURS } from '@kribble/blocks/page-ui'

addBlockBehaviour(...BEHAVIOURS)
```

## Documentation

- [Blocks](https://github.com/getkribble/kribble-blocks/blob/main/docs/blocks.md): syntax of each block
- [Writing a block](https://github.com/getkribble/kribble-blocks/blob/main/docs/writing-a-block.md): create your own blocks

## Development

Clone [`kribble-engine`](https://github.com/getkribble/kribble-engine) and [`kribble-diagrams`](https://github.com/getkribble/kribble-diagrams) next to this repository, and run `pnpm install` and `pnpm build` in the `typescript/` folder of both.

| Command | Description |
| --- | --- |
| `pnpm install` | Installs the dependencies |
| `pnpm test` | Checks the types and runs the tests |
| `pnpm build` | Builds into `dist/` |

Each block has a folder in `src/` with its definition, styles and behaviour. `src/index.ts` and `src/page-ui/` list them.
