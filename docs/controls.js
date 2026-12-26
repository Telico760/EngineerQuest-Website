// Keep the three abilities in the order of the field guide. Avoid sharing gameplay code.
const skills = {
  Warrior:    ['Strike',    'Guard',       'Shield Bash'],
  Mage:       ['Arc Bolt',  'Fireball',    'Arc Volley'],
  Spellblade: ['Strike',    'Fireball',    'Flame Blade'],
  Rogue:      ['Slash',     'Throw Knife', 'Evade'],
  Ranger:     ['Shoot',     'Pierce',      'Mark'],
  Cleric:     ['Smite',     'Heal',        'Holy Light'],
  Summoner:   ['Soul Bolt', 'Call Wisp',   'Soul Link'],
  Scholar:    ['Star Bolt', 'Eclipse',     'Nova'],
  Artificer:  ['Hammer',    'Sentry',      'Overload'],
  Alchemist:  ['Acid',      'Elixir',      'Fire Bomb'],
  Druid:      ['Thorn',     'Regrowth',    'Briars'],
  Monk:       ['Jab',       'Focus',       'Chi Wave']
}
const picker = document.getElementById('class-pick')
const abilities = document.querySelectorAll('#combat .skill')
for (const name of Object.keys(skills)) picker.add(new Option(name, name))
function refresh() {
  abilities.forEach((cell, i) => { cell.textContent = skills[picker.value][i] })
}
picker.addEventListener('change', refresh)
window.addEventListener('pageshow', refresh)
document.getElementById('chooser').hidden = false
refresh()
