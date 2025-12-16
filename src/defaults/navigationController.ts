import type { Present } from "../elements"

export default function defaultNavigate(present: Present) {
  function keydown(e: KeyboardEvent) {
    if ((e.code === 'ArrowRight' || e.code === 'Enter') && present.shown < present.slides.length - 1) {
      present.shown++
    } else if (e.code === 'ArrowLeft' && present.shown > 0) {
      present.shown--
    }
  }

  document.addEventListener('keydown', keydown)
}
