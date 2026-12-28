import type { BlockHtml, TextBlockDefinition } from '@kribble/engine/blocks'

const SPACES_PER_LEVEL = 2

/** One name per line, indented by two spaces for each folder that it is in. */
export const fileTree: TextBlockDefinition = {
  kind: 'text',
  name: 'file-tree',

  toHtml({ from, text }, html) {
    const lines = text.split('\n').filter((line) => line.replace(/^ +/, '') !== '')
    const entries = lines.map((line) => renderLine(line, html))
    return `<div class="file-tree"${html.lineMark(from)}>${entries.join('')}</div>`
  },
}

function renderLine(line: string, html: BlockHtml) {
  const name = line.replace(/^ +/, '')
  const depth = Math.floor((line.length - name.length) / SPACES_PER_LEVEL)
  const isFolder = name.endsWith('/')
  const label = html.escape(isFolder ? name.slice(0, -1) : name)
  return `<div class="${isFolder ? 'folder' : 'file'}" style="--depth:${depth}">${label}</div>`
}
