import type Slide from "./slide"

export default class Present extends HTMLElement {
  protected slides: Slide[]

  constructor() {
    super()

    this.slides = []

    for (const slide of this.querySelectorAll<Slide>('p-slide').values()) {
      this.slides.push(slide)
    }

    this.attachShadow({ mode: 'open' })
  }

  renderSlide(n: number) {
    const slide = this.slides.at(n)

    if (!this.shadowRoot)
      return

    if (slide)
      this.shadowRoot.innerHTML = slide.innerHTML
    else
      this.shadowRoot.innerHTML = '🦗🦗🦗'
  }
}
