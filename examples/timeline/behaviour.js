// A click on a date shows or hides its content.

/** @type {import('@kribble/engine/page-ui').BlockBehaviour} */
export default {
  handleClick(event) {
    const date = event.target.closest('.timeline-date')
    if (!date) return false
    date.nextElementSibling.toggleAttribute('hidden')
    return true
  },

  reveal(element) {
    if (element.matches('.timeline-content')) element.hidden = false
  },
}
