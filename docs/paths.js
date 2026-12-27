// Old links to topics on the former single page keep their query and selected view.
(() => {
  const ids = {
    'avarren.html': ['folio','prev','next','enlarge','fig-label','zoom','from','race','side','job','path','roll','share','copied','guild','task','story','war','houses','races','lineage','heritage','people','plate','outfits','origins','build','result','world','guilds','board','concept'],
    'journal.html': ['play','road-title','rest-heading','rest-after','rest-before','rest-split','old-view','new-view','rest-guide','rest-note','rest-link','scene','location','larger','journal','plans','post-road','wagon-rest','rest-compare','playtest','places','window-heading','field-image'],
    'archive.html': ['fitting','portraits','roadmap','updates','gallery','studies','game','violence']
  }
  function redirect() {
    const params = new URLSearchParams(location.search)
    const hash = location.hash.slice(1)
    let destination = Object.keys(ids).find(file => ids[file].includes(hash))
    if (!destination && !hash) {
      if (params.has('hero')) destination = 'avarren.html#origins'
      else if (params.has('view')) destination = 'journal.html#wagon-rest'
      else if (params.has('lineage')) destination = 'archive.html#portraits'
    }
    if (destination) {
      const url = new URL(destination, location.href)
      url.search = location.search
      if (hash) url.hash = hash
      location.replace(url.href)
    }
  }
  window.addEventListener('hashchange', redirect)
  redirect()
})()
