'use client'

// ─── senior-security: Client-side protection module
// Runs only in browser, isolated from SSR
// ────────────────────────────────────────────────────────────────

const DEVTOOLS_THRESHOLD = 160

const BLOCKED_KEYS      = new Set(['F12', 'F11'])
const CTRL_SHIFT_KEYS   = new Set(['I', 'J', 'C', 'K', 'U'])
const CTRL_ONLY_KEYS    = new Set(['U', 'S', 'P'])

function isDevToolsOpen(): boolean {
  return (
    window.outerWidth  - window.innerWidth  > DEVTOOLS_THRESHOLD ||
    window.outerHeight - window.innerHeight > DEVTOOLS_THRESHOLD
  )
}

function wipePage(): void {
  const main = document.getElementById('main-content')
  if (main) main.remove()
  document.body.innerHTML = ''
  document.body.style.background = '#0c0c0c'
}

function handleContextMenu(e: MouseEvent): void {
  e.preventDefault()
  e.stopPropagation()
}

function handleKeyDown(e: KeyboardEvent): void {
  const key = e.key.toUpperCase()
  const blocked =
    BLOCKED_KEYS.has(e.key) ||
    (e.ctrlKey && e.shiftKey && CTRL_SHIFT_KEYS.has(key)) ||
    (e.ctrlKey && !e.shiftKey && !e.altKey && CTRL_ONLY_KEYS.has(key))

  if (blocked) {
    e.preventDefault()
    e.stopImmediatePropagation()
  }
}

function handleDragStart(e: DragEvent): void {
  e.preventDefault()
}

export function initSecurity(): () => void {
  // Block right-click
  document.addEventListener('contextmenu', handleContextMenu, true)
  // Block keyboard shortcuts
  document.addEventListener('keydown', handleKeyDown, true)
  // Block drag
  document.addEventListener('dragstart', handleDragStart)

  // DevTools detection — poll every 1.5s
  const interval = setInterval(() => {
    if (isDevToolsOpen()) {
      wipePage()
      clearInterval(interval)
    }
  }, 1500)

  // DevTools detection — on resize
  const handleResize = () => {
    if (isDevToolsOpen()) {
      wipePage()
      clearInterval(interval)
    }
  }
  window.addEventListener('resize', handleResize, { passive: true })

  // Cleanup function (called on component unmount)
  return () => {
    document.removeEventListener('contextmenu', handleContextMenu, true)
    document.removeEventListener('keydown', handleKeyDown, true)
    document.removeEventListener('dragstart', handleDragStart)
    window.removeEventListener('resize', handleResize)
    clearInterval(interval)
  }
}
