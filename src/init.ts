import Present from './elements/present'

export default function init() {
  console.log('(")> Peng!')

  customElements.define('p-present', Present)
}
