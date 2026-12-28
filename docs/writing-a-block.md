# Writing a block

You can create your own blocks with JavaScript and CSS. A build step isn't required. Custom blocks work in pages, published sites, Word documents and editors.

A block consists of up to three files in a separate folder:

| File | Content |
| --- | --- |
| `block.js` | [Definition of the block](#create-the-block) |
| `styles.css` | [Styles](#add-styles) (optional) |
| `behaviour.js` | [Interactive behaviour](#add-interactivity) in the browser (optional) |

## Choose a type

| `kind` | Content in the page | Output | Examples |
| --- | --- | --- | --- |
| `markdown` | Markdown between `:::name` and `:::` | HTML | Tabs, steps, cards |
| `text` | Any text between ```` ```name ```` and ```` ``` ```` | HTML | File trees |
| `drawing` | Any text between ```` ```name ```` and ```` ``` ```` | SVG | Diagrams, charts |

## Create the block

`block.js` exports the definition of the block. The following examples are complete blocks.

### Text block

```js price/block.js
export default {
  kind: 'text',
  name: 'price',
  toHtml: ({ text }, html) => `<p class="price">$${html.escape(text.trim())}</p>`,
}
```

````markdown
```price
12.00
```
````

### Markdown block

```js aside/block.js
export default {
  kind: 'markdown',
  name: 'aside',
  toHtml: ({ children }, html) => `<aside>${html.writeNodes(children)}</aside>`,
}
```

```markdown
:::aside
Also works on **Linux**.
:::
```

### Drawing block

A drawing returns an SVG image for the light and the dark theme:

```js progress/block.js
const COLOURS = { light: '#d97706', dark: '#f59e0b' }

export default {
  kind: 'drawing',
  name: 'progress',
  draw: ({ text }) => ({ light: drawBar(text, 'light'), dark: drawBar(text, 'dark') }),
}

function drawBar(text, theme) {
  const width = Math.min(Number.parseInt(text) || 0, 100) * 2
  const bar = `<rect width="${width}" height="12" rx="6" fill="${COLOURS[theme]}"/>`
  return { svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 12">${bar}</svg>`, width: 200, height: 12 }
}
```

````markdown
```progress
75
```
````

`kind`, `name` and `toHtml` (or `draw` for drawings) are required. The name can contain lowercase letters, digits and hyphens, and has to be unique.

### Write HTML

The second parameter of `toHtml` has functions that convert content to HTML and escape it:

> [!WARNING]
> Always use these functions for content from the page. Otherwise, a page could run scripts in the browser of its readers. In SVG images, you have to escape text yourself.

| Function | Output |
| --- | --- |
| `html.writeNodes(children)` | Content of a block or section |
| `html.writeInlines(heading.children)` | Text of a heading, including formatting and links |
| `html.writeImage(image)` | Image |
| `html.escape(text)` | Escaped text, for elements and attributes |
| `html.escapeAddress(address)` | Escaped address, for `href` and `src` |
| `html.createId(heading)` | `id` for a section, so that links to its heading work |
| `html.lineMark(from)` | Attribute that connects an element to its line in the text, for editors |

### Split content into sections

If you set `hasParts`, the content of a `markdown` block is split at its headings. Tabs, steps and the [timeline](../examples/timeline/block.js) example use this:

```js
export default {
  kind: 'markdown',
  name: 'timeline',
  hasParts: true,

  toHtml({ parts }, html) {
    const events = parts.map(({ heading, children }) =>
      `<li id="${html.createId(heading)}">${html.writeInlines(heading.children)}${html.writeNodes(children)}</li>`)
    return `<ul class="timeline">${events.join('')}</ul>`
  },
}
```

### Optional fields

| Field | Type | Description |
| --- | --- | --- |
| `hasTitle: true` | `markdown` | Allows a title, as in `:::name Title`. It is available as `block.title` |
| `check(block)` | `markdown` | Validates the block. Returns an error message or nothing |
| `check(code)` | `text`, `drawing` | Validates the text. Returns a list of errors: `[{ line: 1, message: '…' }]` |
| `snippet` | `markdown` | Text that editors insert when the block is selected from the suggestions, such as `'timeline\n### ${1:Date}\n$0\n:::'` |
| `grammar` | `text`, `drawing` | [Syntax highlighting](#syntax-highlighting) in editors |
| `toPrint(block, print)` | `markdown`, `text` | Output in [Word documents](#word-documents) |

For `text` and `drawing` blocks, `text` contains the content and `name` the rest of the first line, for example `class` in ```` ```diagram class ````.

## Add styles

Create a file named `styles.css` in the folder of the block:

```css price/styles.css
.page .price { font-size: 1.5em; color: var(--page-accent); }
```

Start each selector with `.page`, and use the name of the block for its classes to avoid conflicts.

Use the following variables for colours. They adapt to the light and dark theme and to the design of a site.

| Variable | Use |
| --- | --- |
| `--page-text`, `--page-muted` | Text and secondary text |
| `--page-background`, `--page-soft` | Background of the page and of boxes |
| `--page-line` | Borders |
| `--page-accent` | Links and highlights |

## Add interactivity

Blocks that respond to user input need a `behaviour.js` file. All functions are optional:

```js behaviour.js
export default {
  // New content is on the page. `root` is the element around it.
  show(root) {},

  // Return true if the click was for this block.
  handleClick(event, root) {
    return false
  },

  // Called before a link jumps to something inside `element`. Open it if it is closed.
  reveal(element, root) {},
}
```

For an example, see the [timeline](../examples/timeline/behaviour.js), whose entries can be expanded and collapsed.

## Use the block

Place the folders of all your blocks in one directory:

```file-tree
blocks/
  price/
    block.js
    styles.css
  timeline/
    block.js
    styles.css
    behaviour.js
```

| Environment | Instructions |
| --- | --- |
| Command line, for testing | `KRIBBLE_BLOCKS=./blocks kribble render page.md` |
| Kribble server | See [Custom blocks](https://github.com/getkribble/kribble-web/blob/main/docs/custom-blocks.md) |
| Node.js application | `await addBlocksFromFolder('blocks')` from `@kribble/engine/added-blocks` |
| Browser application | `addBlocks([price])` from `@kribble/engine`, `addBlockBehaviour(behaviour)` from `@kribble/engine/page-ui`, and your CSS |

If a block isn't available or throws an error, its content is displayed without formatting, and the page contains a warning.

## Word documents

By default, a Word document contains the content of `markdown` blocks, the text of `text` blocks and the light version of drawings. Implement `toPrint` to change the output. This example adds a title to each section:

```js
toPrint({ parts }, print) {
  for (const { heading, children } of parts) {
    print.addTitled(print.getRuns(heading.children), children, heading)
  }
},
```

| Function | Output |
| --- | --- |
| `print.addNodes(children)` | Content of a block or section |
| `print.addTitled(title, children, heading)` | Title followed by content |
| `print.addPicture(image)` | Image |
| `print.addIndented(() => { … })` | Content that is added in the callback, indented |
| `print.add(content)` | Paragraph, list item, table or other element |

A title is a list of text segments, such as `[{ text: 'Price', isBold: true }]`. Use `print.getRuns(nodes)` to create it from a heading, and `print.addAddress(runs, address)` to turn it into a link.

## Syntax highlighting

To highlight the text of a `text` or `drawing` block in editors, add a grammar in the format of TextMate, which is also used by VS Code:

```js
grammar: {
  patterns: [
    { match: '#.*$', name: 'comment' },
    { match: '\\b\\d+\\b', name: 'constant.numeric' },
    { begin: '"', end: '"', name: 'string' },
  ],
},
```

Supported names include `keyword`, `string`, `comment`, `constant.numeric`, `entity.name.function` and `entity.name.tag`. If several patterns match at the same position, the first one is used.

## TypeScript types

The types for blocks are exported from `@kribble/engine/blocks`. You can also use them in JavaScript to get completion and type checks in your editor:

```js
/** @type {import('@kribble/engine/blocks').MarkdownBlockDefinition} */
export default {
  kind: 'markdown',
  // …
}
```
