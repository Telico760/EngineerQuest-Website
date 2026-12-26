(() => {
  const buttons = [...document.querySelectorAll('[data-layout]')];
  const tabs = [...document.querySelectorAll('[data-context]')];
  const image = document.getElementById('layout-image');
  const layouts = {
    standard: {
      name: 'Standard',
      image: 'assets/guide-controls.webp',
      note: 'Keep your thumb on the camera stick. Use the right bumper and trigger to attack.',
      keys: {interact: 'X', light: 'RB', skill: 'Y', heavy: 'RT'}
    },
    alternate: {
      name: 'Alternate',
      image: 'assets/guide-controls-alt.webp',
      note: 'Attack with X and Y. The right bumper now interacts, and the right trigger uses your class skill.',
      keys: {interact: 'RB', light: 'X', skill: 'RT', heavy: 'Y'}
    }
  };
  function chooseLayout(id) {
    const layout = layouts[id];
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.layout === id)));
    document.querySelectorAll('[data-name]').forEach(label => label.textContent = layout.name);
    document.querySelectorAll('[data-full]').forEach(link => link.href = layout.image);
    document.querySelectorAll('kbd').forEach(key => {
      if (key.dataset.binding) key.textContent = layout.keys[key.dataset.binding];
      key.dataset.key = key.textContent;
    });
    image.alt = layout.name + ' controller layout in Godot. All assignments are listed in the button guide below.';
    image.src = layout.image;
    document.getElementById('layout-note').textContent = layout.note;
  }
  function chooseActivity(id) {
    tabs.forEach(button => {
      const active = button.dataset.context === id;
      button.setAttribute('aria-pressed', String(active));
      document.getElementById(button.dataset.context).hidden = !active;
    });
  }
  buttons.forEach(button => button.addEventListener('click', () => chooseLayout(button.dataset.layout)));
  tabs.forEach(button => {
    button.setAttribute('aria-controls', button.dataset.context);
    button.addEventListener('click', () => chooseActivity(button.dataset.context));
  });
  chooseLayout('standard');
  chooseActivity('road');
  document.querySelector('.selector').hidden = false;
  document.querySelector('.contexts').hidden = false;
})();
