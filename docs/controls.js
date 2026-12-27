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
const kits = {
  Warrior:    ['Sword and shield', 'Hold Guard and use Shield Bash at close range. The shock staggers soldiers in front of you.'],
  Mage:       ['Amber wand', 'Save mana with Arc Bolt, then face a group to cast Arc Volley.'],
  Spellblade: ['Arming sword', 'Ignite Flame Blade and land burning cuts to recover mana.'],
  Rogue:      ['Leaf dagger', 'Use Evade, then close in for a stronger cut within four seconds.'],
  Ranger:     ['Yew longbow', 'Carry twelve arrows. Shoot with an empty quiver to refill. Pierce can hit several foes in a line. Mark costs no arrows.'],
  Cleric:     ['Flanged mace', 'Heal between strikes. Use Holy Light if enemies surround you.'],
  Summoner:   ['Thornstar focus', 'Use Soul Link, then land Soul Bolt within seven seconds on a soldier up to nine metres away. The first eligible hit pulls them toward you.'],
  Scholar:    ['Orrery scepter', 'Mark an enemy with Eclipse, then break the mark with Nova.'],
  Artificer:  ['Forge hammer', 'Set a sentry near your foes and use Overload to strike around it.'],
  Alchemist:  ['Brass flask', 'Throw Fire Bomb into a group. Drink Elixir early so it has time to heal you.'],
  Druid:      ['Briar staff', 'Cast Briars at an enemy’s feet. Use Regrowth to heal over time.'],
  Monk:       ['Iron-shod ash staff', 'Build chi with Jab. Use Chi Wave to sweep around you. Hold forward as you cast to travel with the spin.']
}
const picker = document.getElementById('class-pick')
const abilities = document.querySelectorAll('#combat .skill')
for (const name of Object.keys(skills)) picker.add(new Option(name, name))
function refresh() {
  const [gear, tactic] = kits[picker.value]
  document.getElementById('gear').textContent = gear
  document.getElementById('tactic').textContent = tactic
  abilities.forEach((cell, i) => { cell.textContent = skills[picker.value][i] })
}
picker.addEventListener('change', refresh)
window.addEventListener('pageshow', refresh)
document.getElementById('chooser').hidden = false
refresh()
