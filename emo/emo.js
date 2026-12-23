// 이모지 → 우리 그림 (2026-12-22 사용자가 준 그림) — 이모지는 휴대폰마다 모양이 달라서 같은 그림으로 보이게 해요 (얼쑤 시리즈 공통 방식)
//  · 코드와 저장 기록에는 이모지를 그대로 쓰고, 화면에 그려질 때만 바꿔요
//  · 그림을 더하려면 emo/에 넣고 아래 표에 한 줄 · data-emo="off" 안은 바꾸지 않아요
//  · 화면 글자를 다시 읽는 코드는 바뀐 이모지가 textContent에 없으니 조심해요 (img의 alt에 있어요)
(() => {
  const MAP = {
    '✅': 'check', '⭐': 'star', '⚙': 'gear', '🌅': 'sunrise', '🏠': 'home', '📚': 'books', '👆': 'point_up', '⏱': 'stopwatch', '🎨': 'palette',
    '📱': 'phone', '🔊': 'sound_on', '👧': 'girl', '👦': 'child', '📝': 'memo', '🌟': 'star', '🔒': 'lock', '🔓': 'unlock', '💾': 'save',
    '📤': 'export', '📥': 'inbox', '📋': 'clipboard', '🙋': 'raise_hand', '⏳': 'hourglass', '✏': 'pencil', '⏸': 'pause', '⏹': 'stop', '👫': 'parents',
    '⏰': 'alarm_clock', '🎉': 'party_popper', '🛏': 'bed', '💦': 'wash', '💧': 'water_drop', '🍚': 'rice_bowl', '🪥': 'toothbrush', '📍': 'place_pin', '👕': 'clothes',
    '🎒': 'backpack', '☀': 'sun', '🧴': 'lotion', '🧥': 'coat', '🧼': 'soap', '🥤': 'water_bottle', '🚿': 'shower', '👔': 'clothes',
    '📖': 'open_book', '🔢': 'numbers', '🗒': 'memo', '🍽': 'plate', '🧦': 'socks', '🧢': 'cap', '🙌': 'hooray', '🥛': 'milk', '🍎': 'apple',
    '🎹': 'piano', '⚽': 'soccer_ball', '🧸': 'teddy_bear', '🧹': 'broom', '🗑': 'trash', '👟': 'sneaker', '💊': 'medicine', '🌱': 'sprout', '🐶': 'dog',
    '💤': 'sleep', '🧩': 'puzzle_piece', '💻': 'laptop', '📺': 'tv', '🎧': 'headphones', '🙏': 'please', '❤': 'heart_red', '🎁': 'gift', '👨‍👩': 'parents',
    '🔇': 'sound_off', '🔄': 'repeat', '📅': 'calendar', '❌': 'mark_x', '⚠': 'warning', '✨': 'sparkles', '👑': 'crown', '😊': 'smile', '👏': 'clap',
    '💪': 'strong', '📭': 'inbox', '🎵': 'music_note', '🎊': 'party_popper', '💖': 'heart_pink', '🏆': 'trophy',
    // 2026-12-23 그림 고르기용 (만능 25개 묶음 + 다른 앱 그림)
    '👨‍👩‍👧‍👦': 'family', '👪': 'family', '👥': 'parents', '🧺': 'laundry', '🧽': 'dish_sponge', '🪴': 'plant', '🌪': 'vacuum', '🛌': 'bedding', '🧰': 'toy_box',
    '🪮': 'hairbrush', '🧖': 'towel', '🪢': 'jump_rope', '🥿': 'indoor_shoes', '🔤': 'english_book', '🥩': 'meat', '🗄': 'fridge', '🥚': 'egg', '🐟': 'fish_food',
    '🚰': 'water', '🧊': 'ice', '📦': 'box', '👓': 'glasses', '🧤': 'gloves', '🎀': 'ribbon', '☂': 'umbrella', '🍌': 'banana', '🍓': 'strawberry',
    '🍇': 'grapes', '🍊': 'orange', '🍉': 'watermelon', '🥕': 'carrot', '🥦': 'broccoli', '🥬': 'vegetable', '🍙': 'rice_ball', '🥪': 'sandwich', '🍪': 'cookie',
    '🍭': 'lollipop', '✂': 'scissors', '🖍': 'crayon', '📒': 'notebook', '🏀': 'basketball', '⚾': 'baseball', '🚲': 'bicycle', '🛴': 'kick_scooter', '🎻': 'violin',
    '🎸': 'guitar', '🥁': 'drum', '🎺': 'trumpet', '🎲': 'dice', '🪁': 'kite', '🎮': 'gamepad', '🐱': 'cat', '🐰': 'rabbit', '🐻': 'bear',
    '🐯': 'tiger', '🐥': 'chick', '🦋': 'butterfly', '🐢': 'turtle', '🚌': 'bus', '🚗': 'car', '🚂': 'train', '✈': 'airplane', '🚀': 'rocket',
    '🌈': 'rainbow', '🎈': 'balloon', '🎂': 'cake', '💡': 'lightbulb', '🔑': 'key', '📷': 'camera', '💌': 'letter', '🌳': 'tree', '🌷': 'tulip',
    '👍': 'thumbs_up', '💬': 'speech', '🧮': 'abacus', '🤝': 'handshake', '🎯': 'target', '🔍': 'magnifier', '♻': 'recycle', '🧻': 'tissue', '🛒': 'shopping_cart',
    '🦷': 'tooth', '🌙': 'moon', '👋': 'wave_hand', '👨‍👩‍👧': 'family', '👌': 'okay', '📏': 'ruler', '😷': 'mask_face',
  };
  const BASE = document.currentScript.src.replace(/emo\.js.*$/, '');
  // 긴 것부터 찾아요: 👨‍👩‍👧(이어 붙인 이모지)가 👨로 잘리지 않게 · 표에 없는 이어 붙인 이모지는 건드리지 않아요
  const RE = new RegExp(`(${Object.keys(MAP).sort((a, b) => b.length - a.length).join('|')})\\uFE0F?(?!\\u200D)`, 'gu');
  const SKIP = 'script,style,textarea,title,option,svg,[data-emo="off"]';

  // 큰 캐릭터 얼굴(SVG)도 같은 그림을 쓰게: 이모지 → 그림 주소 (없으면 undefined)
  window.emoSrc = e => { const n = MAP[e.replace(/\uFE0F/g, '')]; return n && `${BASE}${n}.webp`; };

  const st = document.createElement('style');
  st.textContent = '.emo{display:inline-block;width:1.2em;height:1.2em;max-width:none;margin:-.15em 0;vertical-align:-.14em;object-fit:contain;flex:none;pointer-events:none;-webkit-user-drag:none;user-select:none}';
  document.head.append(st);

  function swap(t) {
    const s = t.data;
    if (s.search(RE) < 0 || !t.parentElement || t.parentElement.closest(SKIP)) return;
    const f = document.createDocumentFragment();
    let at = 0;
    for (const m of s.matchAll(RE)) {
      if (s[m.index - 1] === '\u200D') continue;
      if (m.index > at) f.append(s.slice(at, m.index));
      const i = document.createElement('img');
      i.className = 'emo'; i.alt = m[0]; i.draggable = false; i.decoding = 'sync'; i.src = `${BASE}${MAP[m[1]]}.webp`;
      f.append(i);
      at = m.index + m[0].length;
    }
    if (at < s.length) f.append(s.slice(at));
    // 가로로 벌리거나 세로로 쌓는 줄(flex · grid)에서는 그림과 글자가 따로 떨어지지 않게 한 덩어리로 묶어요
    if (f.childNodes.length > 1 && /flex|grid/.test(getComputedStyle(t.parentElement).display)) {
      const w = document.createElement('emo-t'); w.append(f); t.replaceWith(w);
    } else t.replaceWith(f);
  }
  function scan(n) {
    if (n.nodeType === 3) { swap(n); return; }
    if (n.nodeType !== 1 || n.closest(SKIP)) return;
    const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT), list = [];
    while (w.nextNode()) list.push(w.currentNode);
    list.forEach(swap);
  }
  // 화면에 그려지기 전에 바뀌어서 이모지가 잠깐 보였다 사라지지 않아요
  new MutationObserver(ms => ms.forEach(m => (m.type === 'characterData' ? swap(m.target) : m.addedNodes.forEach(scan))))
    .observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  if (document.body) scan(document.body);
  // 처음 나올 때 비어 보이지 않게 미리 받아 둬요
  addEventListener('load', () => setTimeout(() => [...new Set(Object.values(MAP))].forEach(n => { new Image().src = `${BASE}${n}.webp`; }), 1500));
})();
