const menu = document.querySelector('.menu')
const nav = document.querySelector('nav')
function showMenu(open) {
  nav.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', String(open))
  if (open) nav.querySelector('a').focus({ preventScroll: true })
}
menu.hidden = false
menu.addEventListener('click', () => showMenu(!nav.classList.contains('open')))
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) showMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    showMenu(false)
    menu.focus()
  }
})
document.addEventListener('focusin', event => {
  if (!event.target.closest('header')) showMenu(false)
})

const gallery = document.querySelector('.gallery')
const pictures = [...gallery.querySelectorAll('figure')]
const controls = gallery.querySelector('.gallery-controls')
let current = 0
function advance(step) {
  current = (current + step + pictures.length) % pictures.length
  pictures.forEach((picture, i) => { picture.hidden = i !== current })
  const title = pictures[current].querySelector('figcaption').textContent
  controls.querySelector('.counter').textContent = '0' + (current + 1) + ' / 0' + pictures.length + ' · ' + title
}
controls.hidden = false
advance(0)
controls.querySelectorAll('button').forEach((button, i) =>
  button.addEventListener('click', () => advance(i ? 1 : -1)))
gallery.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') advance(-1)
  if (event.key === 'ArrowRight') advance(1)
})
let start
gallery.addEventListener('touchstart', event => { start = event.touches[0] }, { passive: true })
gallery.addEventListener('touchend', event => {
  if (!start) return
  const dx = event.changedTouches[0].clientX - start.clientX
  const dy = event.changedTouches[0].clientY - start.clientY
  if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.5)) advance(dx < 0 ? 1 : -1)
  start = null
}, { passive: true })

const modes = document.querySelectorAll('[data-mode]')
function setMode(mode) {
  document.querySelector('.scheme').dataset.active = mode
  modes.forEach(button => {
    const id = button.dataset.mode
    button.setAttribute('aria-pressed', String(mode === id))
    document.getElementById(id).hidden = mode !== id
  })
}
modes.forEach(button => button.addEventListener('click', () => setMode(button.dataset.mode)))
setMode('both')
document.querySelector('.switch').hidden = false

const photo = document.querySelector('.case-photo img')
const responses = document.querySelectorAll('[data-image]')
responses.forEach(item => item.addEventListener('toggle', () => {
  if (!item.open) return
  responses.forEach(other => { if (other !== item) other.open = false })
  photo.src = '../assets/' + item.dataset.image + '.webp'
}))

const boxes = [...document.querySelectorAll('.memo input')]
const progress = document.querySelector('.progress')
function count() {
  progress.textContent = 'Готово ' + boxes.filter(box => box.checked).length + ' из ' + boxes.length
}
boxes.forEach(box => box.addEventListener('change', count))
progress.hidden = false
count()
const printButton = document.querySelector('.print')
printButton.hidden = false
printButton.addEventListener('click', () => window.print())
