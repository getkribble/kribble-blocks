import { GRAMMARS, readChart, renderChart } from '@kribble/diagrams'
import type { DrawingDefinition } from '@kribble/engine/blocks'

/** kribble-diagrams parses and draws the text. */
export const chart: DrawingDefinition = {
  kind: 'drawing',
  name: 'chart',
  grammar: GRAMMARS.chart,

  check: ({ text }) => readChart(text).problems,

  draw({ text }) {
    const chart = readChart(text)
    return { light: renderChart(chart, 'light'), dark: renderChart(chart, 'dark') }
  },
}
