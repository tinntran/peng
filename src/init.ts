import { defaultNavigate } from './defaults'
import { Present, Slide } from './elements'

export default function init(present: Present | null, navigationController = defaultNavigate) {
  console.log('(")> Peng!')

  customElements.define('p-present', Present)
  customElements.define('p-slide', Slide)

  present = document.querySelector<Present>('p-present') 
  if (!present)
    return

  present.shown = 0

  navigationController(present)
}
