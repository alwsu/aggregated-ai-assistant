const $ = (sel) => document.querySelector(sel)
const $$ = (sel) => document.querySelectorAll(sel)

let currentTabId = 'pane-doubao'

function switchTab(tabId) {
  currentTabId = tabId
  const items = $$('.navbar-item')
  const panes = $$('.tab-pane')

  items.forEach((el) => el.classList.toggle('active', el.dataset.tab === tabId))
  panes.forEach((el) => el.classList.toggle('active', el.id === tabId))

  updateNavState()
}

function getActiveWebview() {
  const pane = $(`#${currentTabId}`)
  return pane ? pane.querySelector('webview') : null
}

function initTabs() {
  $$('.navbar-item').forEach((item) => {
    item.addEventListener('click', () => switchTab(item.dataset.tab))
  })
}

function initNavControls() {
  $('#btn-back').addEventListener('click', () => {
    const wv = getActiveWebview()
    if (wv && wv.canGoBack()) wv.goBack()
  })

  $('#btn-forward').addEventListener('click', () => {
    const wv = getActiveWebview()
    if (wv && wv.canGoForward()) wv.goForward()
  })

  $('#btn-reload').addEventListener('click', () => {
    const wv = getActiveWebview()
    if (wv) wv.reload()
  })
}

function updateNavState() {
  const wv = getActiveWebview()
  const btnBack = $('#btn-back')
  const btnForward = $('#btn-forward')

  if (!wv) {
    btnBack.classList.add('disabled')
    btnForward.classList.add('disabled')
    return
  }

  wv.addEventListener('did-navigate', syncBtnState)
  wv.addEventListener('did-navigate-in-page', syncBtnState)
  syncBtnState()
}

function syncBtnState() {
  const wv = getActiveWebview()
  if (!wv) return
  $('#btn-back').classList.toggle('disabled', !wv.canGoBack())
  $('#btn-forward').classList.toggle('disabled', !wv.canGoForward())
}

function initSettings() {
  const select = $('#default-tab')
  const saved = localStorage.getItem('defaultTab')
  if (saved) select.value = saved

  $('#btn-save-settings').addEventListener('click', () => {
    const val = select.value
    if (val) {
      localStorage.setItem('defaultTab', val)
    } else {
      localStorage.removeItem('defaultTab')
    }
    const toast = $('#save-toast')
    toast.classList.add('show')
    setTimeout(() => toast.classList.remove('show'), 1500)
  })
}

function hideSplash() {
  const splash = $('#splash')
  if (!splash) return
  splash.classList.add('hide')
  setTimeout(() => splash.remove(), 500)
}

document.addEventListener('DOMContentLoaded', () => {
  initTabs()
  initNavControls()
  initSettings()

  const saved = localStorage.getItem('defaultTab')
  switchTab(saved || 'pane-doubao')

  setTimeout(hideSplash, 800)
})
