'use strict';

const $ = selector => document.querySelector(selector);
const editor = $('#editor');
const layout = $('#layout');
const writing = $('#writing');
const board = $('.board');
const keys = $('#keys');
const notice = $('#notice');
let shift = false;
let numeric = false;
let sample = true;
let timer;

function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS(svg.namespaceURI, 'use');
  use.setAttribute('href', '#i-' + name);
  svg.append(use);
  return svg;
}

function announce(text) {
  clearTimeout(timer);
  notice.textContent = text;
  timer = setTimeout(() => { notice.textContent = ''; }, 2200);
}

function update() {
  sample = false;
  const {chars, words} = countText(editor.value);
  $('#count').textContent = chars + ' character' + (chars === 1 ? '' : 's') +
    ' · ' + words + ' word' + (words === 1 ? '' : 's');
}

function insert(value) {
  if (/^\p{M}/u.test(value) && (sample || !editor.selectionStart ||
      /\s/u.test(editor.value[editor.selectionStart - 1]))) {
    return announce('Type a vowel first, then add a mark.');
  }
  if (sample) editor.setSelectionRange(0, editor.value.length);
  editor.setRangeText(value, editor.selectionStart, editor.selectionEnd, 'end');
  update();
  editor.focus({preventScroll:true});
  if (editor.selectionEnd === editor.value.length) editor.scrollTop = editor.scrollHeight;
}

function backspace() {
  if (sample) editor.setSelectionRange(0, editor.value.length);
  const {value, selectionStart, selectionEnd} = editor;
  const start = selectionStart === selectionEnd ? deleteBefore(value, selectionStart) : selectionStart;
  editor.setRangeText('', start, selectionEnd, 'end');
  update();
  editor.focus({preventScroll:true});
}

// A tap on our keys shouldn't open a second keyboard on touch screens.
// Tapping the text itself still lets people type with the device keyboard.
function key(label, fn, style = '', name = '') {
  const button = document.createElement('button');
  button.className = style;
  button.append(label);
  if (name) {
    button.title = name;
    button.setAttribute('aria-label', name);
  }
  button.addEventListener('pointerdown', event => {
    event.preventDefault();
    if (event.pointerType === 'touch') {
      editor.inputMode = 'none';
      editor.blur();
    }
  });
  button.addEventListener('click', fn);
  return button;
}

editor.addEventListener('pointerdown', () => {
  editor.inputMode = 'text';
  sample = false;
});
editor.addEventListener('focus', () => { if (sample) editor.select(); });
editor.addEventListener('input', update);
editor.addEventListener('keydown', event => {
  if (layout.value !== 'legacy' || event.isComposing || event.metaKey) return;
  const alt = event.getModifierState('AltGraph') || (event.altKey && !event.ctrlKey);
  if (event.ctrlKey && !alt) return;
  const physical = event.code.startsWith('Key') ? event.code.slice(3).toLowerCase() : OVERRIDES[event.code];
  if (!physical || (!LETTERS.has(physical) && !Object.hasOwn(LEGACY,physical) &&
    !(event.shiftKey && (physical === '-' || physical === '6')))) return;
  if (alt && !(Object.hasOwn(LEGACY,physical) && LETTERS.has(physical))) return;
  event.preventDefault();
  insert(mapKey(physical, event.shiftKey, true, alt));
});

for (const [mark, name] of MARKS) {
  $('#marks').append(key('a' + mark, () => insert(mark), 'mark', name));
}

function render() {
  keys.replaceChildren();
  const legacy = layout.value === 'legacy';
  const rows = numeric ? ['1234567890', '@#$%&-+()', '!?/:;\'"'] : KEYS;
  rows.forEach((letters, index) => {
    const row = document.createElement('div');
    row.className = 'keyrow';
    if (index === 2 && !numeric) {
      const toggle = key(icon('arrow-big-up'), () => {
        shift = !shift;
        render();
      }, 'key special' + (shift ? ' active' : ''), 'Shift');
      toggle.setAttribute('aria-pressed', String(shift));
      row.append(toggle);
    }
    for (const letter of letters) {
      const output = numeric ? letter : mapKey(letter, shift, legacy);
      const accent = MARKS.find(([mark]) => mark === output);
      const button = key(accent ? 'a' + output : output, () => {
        insert(output);
        if (shift) { shift = false; render(); }
      }, accent ? 'key accent' : 'key', accent ? accent[1] : '');
      if (accent) {
        const hint = document.createElement('small');
        hint.textContent = letter.toUpperCase();
        button.append(hint);
      }
      row.append(button);
    }
    if (index === 2) row.append(key(icon('delete'), backspace, 'key special', 'Backspace'));
    keys.append(row);
  });
  const bottom = document.createElement('div');
  bottom.className = 'keyrow';
  bottom.append(
    key(numeric ? 'ABC' : '?123', () => {
      numeric = !numeric;
      shift = false;
      render();
    }, 'key special'),
    key(',', () => insert(','), 'key'),
    key('space', () => insert(' '), 'key space'),
    key('.', () => insert('.'), 'key'),
    key(icon('corner-down-left'), () => insert('\n'), 'key special enter', 'Enter')
  );
  keys.append(bottom);
}

layout.addEventListener('change', () => {
  shift = numeric = false;
  render();
  announce(layout.value === 'legacy' ? 'SIL shortcuts on' : 'QWERTY on');
});

function setExpanded(open) {
  const button = $('#expand');
  const title = open ? 'Minimize editor' : 'Expand editor';
  button.title = title;
  button.setAttribute('aria-label', title);
  button.replaceChildren(icon(open ? 'minimize-2' : 'maximize-2'));
  (open ? writing : $('#keyboard')).append(board);
  if (open) writing.showModal();
  else button.focus({preventScroll:true});
}

$('#expand').onclick = () => writing.open ? writing.close() : setExpanded(true);
writing.onclose = () => setExpanded(false);
writing.onclick = event => { if (event.target === writing) writing.close(); };

$('#clear').onclick = () => {
  if (!sample && editor.value && !confirm('Clear your text? This cannot be undone.')) return;
  editor.value = '';
  update();
  editor.focus({preventScroll:true});
};

$('#copy').onclick = async () => {
  if (!editor.value) return announce('Nothing to copy');
  try {
    await navigator.clipboard.writeText(editor.value);
    announce('Copied');
  } catch {
    editor.focus();
    editor.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch {}
    announce(copied ? 'Copied' : 'Text selected. Use Copy on your device.');
  }
};

$('#download').onclick = () => {
  if (!editor.value) return announce('Nothing to save');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([editor.value], {type:'text/plain;charset=utf-8'}));
  a.download = 'kayan-text.txt';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};

function renderExamples(vowel) {
  const examples = $('#examples');
  const shortcuts = ['F', 'Z', 'J', 'V', 'Shift + -', 'Q', 'X'];
  examples.replaceChildren();
  MARKS.forEach(([mark, name], index) => {
    const letter = document.createElement('span');
    letter.textContent = vowel + mark;
    const example = key(letter, () => {
      insert(vowel + mark);
      $('#keyboard').scrollIntoView({block:'center'});
    });
    const shortcut = document.createElement('kbd');
    shortcut.textContent = shortcuts[index];
    example.append(name, shortcut);
    examples.append(example);
  });
}

function choices(selector, onSelect) {
  const buttons = document.querySelectorAll(selector + ' button');
  buttons.forEach(button => {
    button.onclick = () => {
      buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      onSelect(button.textContent);
    };
  });
}

const devices = {
  Android: [
    $('#open-package').textContent,
    $('#activate').textContent
  ],
  iOS: [
    'Download the keyboard in Safari. In Files, find kayan_keyboard.kmp, tap Share and choose Keyman to install it.',
    'Go to Settings → General → Keyboard → Keyboards → Add New Keyboard and select Keyman. Use the globe key to switch to it.'
  ],
  Windows: [
    'Download the keyboard. Double-click kayan_keyboard.kmp in Downloads and choose Install.',
    'Open the Keyman menu in the taskbar, choose KaYan-KeyBoard and try typing in Notepad.'
  ],
  macOS: [
    'Download the keyboard and open kayan_keyboard.kmp with Keyman. Confirm installation.',
    'In System Settings → Keyboard, add Keyman as an input source. Select it in the input menu and choose KaYan-KeyBoard.'
  ],
  Linux: [
    'Download the keyboard. Open kayan_keyboard.kmp with Keyman or select it in Keyman Configuration to install.',
    'Add the keyboard to your desktop’s input sources. Select it from the input menu, then try it in your text editor.'
  ]
};

choices('.vowels', renderExamples);
choices('#devices', device => {
  $('#platform').textContent = 'for ' + device;
  $('#open-package').textContent = devices[device][0];
  $('#activate').textContent = devices[device][1];
});
const currentDevice = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1) ? 'iOS' :
  Object.keys(devices).find(device => navigator.userAgent.includes(device)) ||
  (/Macintosh/.test(navigator.userAgent) ? 'macOS' : '');
if (currentDevice) {
  [...document.querySelectorAll('#devices button')].find(b => b.textContent === currentDevice).click();
}

function toggleMenu(open) {
  $('.nav').classList.toggle('open', open);
  $('.menu').setAttribute('aria-expanded', String(open));
  $('.menu').replaceChildren(icon(open ? 'x' : 'menu'));
}
$('.menu').onclick = () => toggleMenu(!$('.nav').classList.contains('open'));
document.addEventListener('click', event => {
  if (!event.composedPath().includes($('.menu')) && $('.nav').classList.contains('open')) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && $('.nav').classList.contains('open')) {
    toggleMenu(false);
    $('.menu').focus();
  }
});

$('#share').onclick = async () => {
  const url = $('link[rel=canonical]').href;
  try {
    if (navigator.share) return await navigator.share({title:'KaYan Keyboard', url});
    await navigator.clipboard.writeText(url);
    $('#share-result').textContent = 'Link copied';
  } catch (error) {
    if (error.name !== 'AbortError') window.prompt('Copy the keyboard link', url);
  }
};

render();
renderExamples('a');
update();
sample = true;
