'use strict'
;(() => {
  const select = (q, root = document) => root.querySelector(q)
  const all = (q, root = document) => [...root.querySelectorAll(q)]
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const mobile = matchMedia('(max-width: 850px)')
  const bar = select('.eq-bar')
  const menu = select('.eq-menu')
  const links = select('.eq-links')
  function toggle(open) {
    menu.setAttribute('aria-expanded', String(open))
    links.hidden = mobile.matches && !open
    menu.hidden = !mobile.matches
    bar.classList.toggle('is-open', open)
  }
  toggle(false)
  mobile.addEventListener('change', () => toggle(false))
  menu.addEventListener('click', () => toggle(links.hidden))
  links.addEventListener('click', e => {
    if (e.target.closest('a') && mobile.matches) toggle(false)
  })
  document.addEventListener('click', e => {
    if (bar.classList.contains('is-open') && !bar.contains(e.target)) toggle(false)
  })
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && bar.classList.contains('is-open')) {
      toggle(false)
      menu.focus()
    }
  })
  bar.addEventListener('focusout', e => {
    if (e.relatedTarget && !bar.contains(e.relatedTarget)) toggle(false)
  })
  const plainClick = e => !(e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
  const player = select('#viewer')
  const films = {
    campaign: { name: 'War of the Hollow Throne', game: '3d', still: 'dragon' },
    thorns: { name: 'A Bed of Thorns', game: '2d', still: 'thunder' }
  }
  if (player && player.showModal) {
    const slot = select('#movie-slot')
    let opener = null
    all('[data-movie]').forEach(link => {
      link.setAttribute('aria-haspopup', 'dialog')
      link.addEventListener('click', e => {
        if (!plainClick(e)) return
        const id = link.dataset.movie
        const film = films[id]
        if (!film) return
        e.preventDefault()
        opener = link
        select('#watch-title').textContent = film.name
        select('#movie-save').href = link.href
        select('#movie-save').download = id + '-trailer-1080p.mp4'
        select('#movie-info').href = film.game + '.html#trailer'
        const video = document.createElement('video')
        video.setAttribute('aria-label', film.name + ' gameplay trailer')
        video.poster = 'assets/games/' + film.still + '.webp'
        video.controls = true
        video.playsInline = true
        video.preload = 'none'
        video.src = link.href
        const track = document.createElement('track')
        track.kind = 'captions'
        track.label = 'English'
        track.srclang = 'en'
        track.src = 'assets/films/' + id + '.en.vtt'
        video.append(track)
        slot.replaceChildren(video)
        player.showModal()
        video.play().catch(() => { /* Native play remains available. */ })
      })
    })
    select('[data-dismiss]', player).addEventListener('click', () => player.close())
    player.addEventListener('click', e => { if (e.target === player) player.close() })
    player.addEventListener('close', () => {
      const video = select('video', slot)
      if (video) {
        video.pause()
        video.removeAttribute('src')
        video.load()
        slot.replaceChildren()
      }
      if (opener) opener.focus({ preventScroll: true })
    })
  }
  const inline = select('#trailer-video')
  if (inline) {
    const trigger = select('[data-start]')
    function playHere() {
      inline.focus({ preventScroll: true })
      inline.scrollIntoView({ block: 'center', behavior: reduced.matches ? 'instant' : 'smooth' })
      inline.play().catch(() => { /* Native play remains available. */ })
    }
    all('#transcript time').forEach(stamp => {
      const button = document.createElement('button')
      button.type = 'button'
      button.textContent = stamp.textContent
      button.setAttribute('aria-label', 'Play from ' + stamp.textContent)
      button.addEventListener('click', () => {
        inline.currentTime = Number(stamp.dataset.offset)
        playHere()
      })
      stamp.replaceWith(button)
    })
    trigger.addEventListener('click', e => {
      if (!plainClick(e)) return
      e.preventDefault()
      if (location.hash !== '#trailer' && location.protocol !== 'file:') {
        history.pushState(null, '', '#trailer')
      }
      playHere()
    })
  }
  const gallery = select('.eq-screens')
  if (gallery) {
    const thumbs = all('[data-still]', gallery)
    const frame = select('#frame', gallery)
    const large = select('.eq-open', gallery)
    const step = select('.eq-step', gallery)
    const number = n => String(n).padStart(2, '0')
    let index = 0
    step.hidden = false
    function show(i, share = true) {
      index = (i + thumbs.length) % thumbs.length
      const current = thumbs[index]
      const { name, description, still } = current.dataset
      thumbs.forEach((a, n) => n === index ? a.setAttribute('aria-current','true') : a.removeAttribute('aria-current'))
      frame.src = large.href = current.href
      frame.alt = description
      select('figcaption strong', gallery).textContent = name
      select('figcaption span', gallery).textContent = description
      select('[data-count]', gallery).textContent = number(index+1) + ' / ' + number(thumbs.length)
      if (share && location.protocol !== 'file:') {
        const url = new URL(location.href)
        url.searchParams.set('shot',still)
        url.hash = 'screenshots'
        history.replaceState(null, '', url)
      }
    }
    const initial = () => {
      const name = new URL(location.href).searchParams.get('shot')
      const selected = thumbs.findIndex(a => a.dataset.still === name)
      show(Math.max(0, selected), false)
    }
    initial()
    window.addEventListener('popstate', initial)
    thumbs.forEach((a,i) => a.addEventListener('click', e => {
      if (!plainClick(e)) return
      e.preventDefault()
      show(i)
    }))
    all('[data-delta]', step).forEach(b => b.addEventListener('click', () => show(index + Number(b.dataset.delta))))
    gallery.addEventListener('keydown', e => {
      if (e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return
      const next = { ArrowLeft: index-1, ArrowRight: index+1, Home: 0, End: thumbs.length-1 }[e.key]
      if (next === undefined) return
      e.preventDefault()
      show(next)
      if (e.target.closest('.eq-thumbs')) thumbs[index].focus()
    })
    let point = null
    large.addEventListener('touchstart', e => {
      point = e.touches.length === 1 ? e.touches[0] : null
    }, { passive: true })
    large.addEventListener('touchend', e => {
      if (!point || e.touches.length) return
      const dx = e.changedTouches[0].clientX - point.clientX
      const dy = e.changedTouches[0].clientY - point.clientY
      point = null
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)*1.6) {
        if (e.cancelable) e.preventDefault()
        show(index + (dx < 0 ? 1 : -1))
      }
    }, { passive: false })
    large.addEventListener('touchcancel', () => { point = null })
  }
  window.addEventListener('pagehide', () => {
    if (player?.open) player.close()
    all('video').forEach(v => v.pause())
  })
})()
