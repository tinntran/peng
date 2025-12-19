import type Slide from "./slide"

export default class Present extends HTMLElement {
  static observedAttributes = ['shown']

  slides: Slide[]
  
  protected _shown: number
  protected _interactive: boolean

  set shown(n: number) {
    this._shown = n
    this.setAttribute('shown', n.toString())
  }

  get shown() {
    return this._shown
  }

  set interactive(b: boolean) {
    this._interactive = b
    this.setAttribute('interactive', b.toString())
  }

  get interactive() {
    return this._interactive
  }

  constructor() {
    super()

    this._shown = -1
    this._interactive = false

    this.style.userSelect = 'none'

    this.slides = []

    for (const slide of this.querySelectorAll<Slide>('p-slide').values()) {
      this.slides.push(slide)
    }

    this.attachShadow({ mode: 'open' })
  }

  attributeChangedCallback(name: string, _oldValue: unknown, _newValue: unknown) {
    if (name === 'shown') {
      if (!this.shadowRoot)
        return

      const slide = this.slides[this.shown]

      if (slide)
        this.shadowRoot.innerHTML = slide.innerHTML
      else
        this.shadowRoot.innerHTML = '🦗🦗🦗'
    } else if (name === 'interactive') {
    }
  }
}
