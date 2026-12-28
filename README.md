# Kribble blocks

Tabs, steps, cards, diagrams and more, for pages written in markdown. They are plugins of [`@kribble/engine`](https://github.com/getkribble/kribble-engine), and you can write your own the same way.

![A page with steps, tabs, cards, details and a file tree](docs/_assets/blocks.png)

| Syntax | Result |
| --- | --- |
| [`:::tabs`](docs/blocks.md#tabs) | Alternative content in tabs |
| [`:::steps`](docs/blocks.md#steps) | Numbered instructions |
| [`:::cards`](docs/blocks.md#cards) | Grid of links |
| [`:::details Title`](docs/blocks.md#details) | Collapsible content |
| [```` ```file-tree ````](docs/blocks.md#file-trees) | Folder structure |
| [```` ```diagram ````](docs/blocks.md#diagrams) | Flow, sequence or class diagram |
| [```` ```chart ````](docs/blocks.md#charts) | Bar, line, area or pie chart |

## Custom blocks

You can create a block with a single JavaScript file, without a build step or dependencies:

```js
export default {
  kind: 'text',
  name: 'price',
  toHtml: ({ text }, html) => `<p class="price">$${html.escape(text.trim())}</p>`,
}
```

See [Writing a block](docs/writing-a-block.md) for styles, interactivity and Word export. A complete example is in [`examples/timeline`](examples/timeline).

## Usage

To use the blocks in your own application, see the [README of the package](typescript/README.md).

## Contributing

| Folder | Content |
| --- | --- |
| `docs/` | The syntax of the blocks, and a guide to writing new ones |
| `examples/` | A complete custom block |
| [`cases/`](cases/README.md) | Test cases for all implementations |
| [`typescript/`](typescript/README.md) | The implementation, published as `@kribble/blocks` |

- **Change a block:** change `docs/`, add or change a case, then change the implementation. Existing pages have to keep their meaning. Anything else is a new major version.
- **Add a block:** if it is useful to most people. Others can be added from [a folder](docs/writing-a-block.md#use-the-block).
- **Another language:** an implementation gets a folder next to `typescript/` and has to pass the cases.

## Licence

[MIT](LICENSE)
