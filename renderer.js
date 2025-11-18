// Simple renderer script to call the preload-exposed API
window.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('changeIcon')
  if (!btn) return

  btn.addEventListener('click', () => {
    if (window.electronAPI && window.electronAPI.toggleIcon) {
      window.electronAPI.toggleIcon()
    } else {
      console.warn('electronAPI.toggleIcon not available')
    }
  })
})
