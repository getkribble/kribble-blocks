import { DIAGRAM_KINDS, GRAMMARS, readDiagram, renderDiagram } from '@kribble/diagrams'
import type { Code, DrawingDefinition } from '@kribble/engine/blocks'

/** kribble-diagrams parses and draws the text. */
export const diagram: DrawingDefinition = {
  kind: 'drawing',
  name: 'diagram',
  grammar: GRAMMARS.diagram,

  check: (code) => read(code).problems,

  draw(code) {
    const diagram = read(code)
    return { light: renderDiagram(diagram, 'light'), dark: renderDiagram(diagram, 'dark') }
  },
}

/** The word after the language is the kind of diagram. */
function read({ name, text }: Code) {
  return readDiagram(text, DIAGRAM_KINDS.find((kind) => kind === name) ?? 'flow')
}
