# Blocks

Blocks add elements to a page that markdown doesn't have, such as tabs, steps and diagrams. You can use any markdown inside them.

![A page with steps, tabs, cards, details and a file tree](_assets/blocks.png)

| Block | Description |
| --- | --- |
| [Tabs](#tabs) | Alternative content, such as instructions for different operating systems |
| [Steps](#steps) | Numbered instructions |
| [Cards](#cards) | Grid of links with descriptions and images |
| [Details](#details) | Collapsible content |
| [File trees](#file-trees) | Folder structures |
| [Diagrams](#diagrams) | Flowcharts, architecture, sequence and class diagrams |
| [Charts](#charts) | Bar, line, area and pie charts |

## Syntax

A block starts with `:::` and its name, and ends with `:::`. Both have to be on a separate line, without indentation.

In tabs and steps, each heading starts a new tab or step. The first heading determines the level. Headings of a lower level are part of the content.

Blocks can be nested. `:::` always closes the innermost open block.

## Tabs

```markdown
:::tabs
### macOS
Use brew.

### Windows
Use the installer.
:::
```

When a reader selects a tab, all other tabs on the page with the same title are selected as well. A link to a heading inside a tab opens that tab.

## Steps

```markdown
:::steps
### Install
Run the installer.

### Configure
Edit the config.
:::
```

The steps are numbered automatically.

## Cards

```markdown
:::cards
- [Quests](quests.md): Set up your first quest
  ![Quest board](_assets/quests.png)
- [Collections](collections.md): Reward players for gathering
:::
```

Each list item is a card. It starts with a link, which can be followed by a colon and a description, and by an image. Other content in the block is displayed normally.

## Details

```markdown
:::details What is a space?
Pages that the same people can see.
:::
```

The text after the name is the title. The content is hidden until the reader opens it.

## File trees

````markdown
```file-tree
src/
  index.ts
README.md
```
````

Write each file or folder on a separate line, and indent the content of a folder by two spaces. Folder names end with `/`.

## Diagrams

````markdown
```diagram
Visitor [person] -> Web app -> API
```
````

| Type | Use |
| --- | --- |
| ```` ```diagram ```` | Architecture diagrams, flowcharts, use cases |
| ```` ```diagram sequence ```` | Sequence diagrams |
| ```` ```diagram class ```` | Class diagrams |

For shapes, colours, arrows and groups, see [Diagrams](https://github.com/getkribble/kribble-diagrams/blob/main/docs/diagrams.md).

## Charts

````markdown
```chart
bar
Jan: 820
Feb: 932
```
````

The first line is the type of chart: `bar`, `line`, `area`, `pie` or `doughnut`. For titles, units and multiple series, see [Charts](https://github.com/getkribble/kribble-diagrams/blob/main/docs/charts.md).
