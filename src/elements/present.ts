import type Slide from "./slide"

export default class Present extends HTMLElement {
  static observedAttributes = ['shown']

  slides: Slide[]
  protected _shown: number

  set shown(n: number) {
    this.setAttribute('shown', n.toString())
  }

  get shown() {
    return this._shown
  }

  constructor() {
    super()

    this.slides = []
    this._shown = -1

    for (const slide of this.querySelectorAll<Slide>('p-slide').values()) {
      this.slides.push(slide)
    }

    this.attachShadow({ mode: 'open' })
  }

  attributeChangedCallback(name: string, _oldValue: unknown, newValue: unknown) {
    if (name === 'shown') {
      this._shown = Number(newValue)

      if (!this.shadowRoot)
        return

      const slide = this.slides[this.shown]

      if (slide)
        this.shadowRoot.innerHTML = slide.innerHTML
      else
        this.shadowRoot.innerHTML = '🦗🦗🦗'
    }
  }
}
