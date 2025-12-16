import { Present, Slide } from './elements'

export default function init(present: Present | null) {
  console.log('(")> Peng!')

  customElements.define('p-present', Present)
  customElements.define('p-slide', Slide)

  present = document.querySelector<Present>('p-present') 
  if (!present)
    return

  present.renderSlide(0)
}
