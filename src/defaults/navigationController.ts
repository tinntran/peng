import type { Present } from "../elements"

export default function defaultNavigate(present: Present) {
  function keydown(e: KeyboardEvent) {
    if ((e.code === 'ArrowRight' || e.code === 'Enter') && present.shown < present.slides.length - 1) {
      present.shown++
    } else if (e.code === 'ArrowLeft' && present.shown > 0) {
      present.shown--
    }

  }

  const interactiveLayer = document.createElement('div')
  const backwardArea = document.createElement('div')
  const forwardArea = document.createElement('div')

  interactiveLayer.style.position = 'absolute'
  interactiveLayer.style.top = '0'
  interactiveLayer.style.left = '0'
  interactiveLayer.style.width = '100vw'
  interactiveLayer.style.height = '100vh'
  interactiveLayer.style.display = 'grid'
  interactiveLayer.style.gridTemplateColumns = '10% 90%'

  // backwardArea.style.background = 'red'
  backwardArea.style.cursor = 'w-resize'

  // forwardArea.style.background = 'blue'
  forwardArea.style.cursor = 'e-resize'

  interactiveLayer.append(backwardArea)
  interactiveLayer.append(forwardArea)

  present.parentNode?.append(interactiveLayer)

  function forward(e: MouseEvent) {
    if ((e.button === 1 || e.button === 0) && present.shown < present.slides.length - 1) {
      present.shown++
    }
  }

  function backward(e: MouseEvent) {
    if ((e.button === 1 || e.button === 0) && present.shown > 0) {
      present.shown--
    }
  }

  forwardArea.addEventListener('mousedown', forward)
  backwardArea.addEventListener('mousedown', backward)

  document.addEventListener('keydown', keydown)
}
