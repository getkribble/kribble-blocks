# Cases

Test cases for pages with blocks. Every implementation has to produce the same results. Each case in `pages/` consists of three files:

| File | Content |
| --- | --- |
| `<name>.md` | The page |
| `<name>.html` | Its HTML |
| `<name>.json` | Its title, links, headings and errors |

| Case | Covers |
| --- | --- |
| `blocks` | Typical use of every markdown block |
| `block-edges` | Empty blocks, nested blocks, and lines that resemble a block |
| `code` | Diagrams, charts and file trees next to ordinary code |
| `mistakes` | Error messages, and how pages with errors are rendered |

## Update the cases

Run `pnpm vitest run -u` in `typescript/`. This overwrites the HTML and JSON files. Review the changes before you commit them.
