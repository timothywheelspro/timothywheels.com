(() => {
  'use strict';
  const mic = document.getElementById('mic');
  const dataEl = document.getElementById('track-data');
  if (!mic || !dataEl) return;

  const track = JSON.parse(dataEl.textContent || '{}');
  const sideB = track.sideB;
  if (!sideB || sideB.enabled === false) {
    mic.hidden = true;
    return;
  }

  const prompts = Array.isArray(sideB.prompts) ? sideB.prompts : [];
  const example = prompts.map((_, i) => String(sideB.example?.[i] ?? ''));
  if (!prompts.length) {
    mic.hidden = true;
    return;
  }

  const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
  const svg = paths => '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">' + paths + '</svg>';
  const copyIcon = svg('<rect x="8" y="8" width="12" height="13" rx="1.5"/><path d="M15 5V3H3v13h2"/>');
  const downloadIcon = svg('<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>');
  const timerIcon = svg('<circle cx="12" cy="14" r="8"/><path d="M10 2h4m-2 0v4m6 2 2-2m-8 8 3-4"/>');
  const xIcon = svg('<path d="m5 5 14 14m0-14L5 19"/>');
  const $ = id => mic.querySelector('#mic-' + id);

  mic.innerHTML = `
    <div class="mic-wrap">
      <form id="mic-form" autocomplete="off">
        <div class="mic-kicker"><span>${esc(sideB.sideTag || 'SIDE B')}</span> ${esc(sideB.topic || '')}</div>
        <h2>${esc(sideB.heading || 'TAKE THE MIC.')}</h2>
        <p class="mic-intro">${esc(sideB.intro || '')}</p>
        ${prompts.map(([label, placeholder], i) => `
          <label class="mic-field">
            <span>${esc(label)}</span>
            <textarea id="mic-field-${i}" rows="1" placeholder="${esc(placeholder)}" spellcheck="false" autocomplete="off"></textarea>
          </label>`).join('')}
        <div class="mic-options">
          <button type="button" class="mic-link" id="mic-example">Use example</button>
          <button type="button" class="mic-link" id="mic-clear" hidden>Clear notes</button>
        </div>
        <p class="mic-local-note">100% in your browser. Nothing you type is sent, tracked, or stored.</p>
      </form>
      <article id="mic-paper" aria-labelledby="mic-paper-title">
        <div class="mic-print">
          <h3 id="mic-paper-title">${esc(sideB.paperTitle || 'Speaking notes')}</h3>
          <span id="mic-kind">Example</span>
        </div>
        <div id="mic-notes">
          ${prompts.map(([label, placeholder], i) => `<textarea aria-label="Edit speaking notes. ${esc(label)}" id="mic-note-${i}" rows="1" placeholder="${esc(placeholder)}" spellcheck="false" autocomplete="off"></textarea>`).join('')}
        </div>
        <div class="mic-paper-end">
          <span class="mic-hand" id="mic-hint">Make it yours.</span>
          <span id="mic-count"></span>
        </div>
        <div class="mic-tools">
          <button type="button" class="mic-solid" id="mic-open">${timerIcon} Rehearse</button>
          <button type="button" id="mic-copy">${copyIcon} Copy</button>
          <button type="button" id="mic-save" aria-label="Download notes as a text file">${downloadIcon} .txt</button>
        </div>
        <p class="mic-status" id="mic-status" role="status"></p>
      </article>
    </div>
    <dialog id="mic-stage" aria-labelledby="mic-stage-title">
      <div class="mic-stage-wrap">
        <div class="mic-stage-bar">
          <h3 id="mic-stage-title">Rehearsal</h3>
          <button type="button" id="mic-close" aria-label="Close rehearsal">${xIcon}</button>
        </div>
        <div id="mic-script" tabindex="0" aria-label="Speaking notes"></div>
        <div class="mic-deck">
          <div class="mic-dial"><span id="mic-time" role="timer" aria-label="Elapsed time">0:00</span></div>
          <button type="button" class="mic-solid" id="mic-start" autofocus>Start timer</button>
          <button type="button" class="mic-link" id="mic-reset">Reset</button>
        </div>
        <p class="mic-privacy">${esc(sideB.privacyNote || 'Timer only. No audio is recorded.')}</p>
      </div>
    </dialog>`;

  const inputs = prompts.map((_, i) => $('field-' + i));
  const notes = prompts.map((_, i) => $('note-' + i));
  const personal = prompts.map(() => '');
  const sample = [...example];
  let useExample = false;
  let preview = example.some(s => s.trim());
  $('example').hidden = !preview;
  let backup = null;
  let feedback;
  const active = () => useExample ? sample : personal;
  const shown = () => preview ? example : active();
  const text = () => shown().map(s => s.trim()).filter(Boolean).join('\n\n');
  const adjust = field => {
    if (field.hidden) return;
    const scroll = field.scrollTop;
    field.style.height = 'auto';
    field.style.height = field.scrollHeight + 'px';
    field.scrollTop = scroll;
  };
  const fit = () => [...inputs, ...notes].forEach(adjust);

  function render() {
    const values = shown();
    const empty = values.every(s => !s.trim());
    inputs.forEach((field, i) => {
      if (field.value !== active()[i]) field.value = active()[i];
      const node = notes[i];
      if (node.value !== values[i]) node.value = values[i];
      node.hidden = !empty && !values[i].trim() && document.activeElement !== node;
    });
    $('kind').textContent = preview ? 'Example' : 'Your draft';
    $('hint').textContent = preview ? 'Make it yours.' : 'Read it out loud.';
    $('example').textContent = useExample
      ? (personal.some(s => s.trim()) ? 'Back to my notes' : 'Start blank')
      : (sample.some((s, i) => s !== example[i]) ? 'Resume example' : 'Use example');
    $('clear').hidden = useExample || (!backup && (preview || empty));
    $('clear').textContent = backup ? 'Undo clear' : 'Clear notes';
    const words = (text().match(/\S+/g) || []).length;
    $('count').textContent = words + (words === 1 ? ' word' : ' words');
    for (const id of ['open', 'copy', 'save']) $(id).disabled = !words;
    $('status').textContent = '';
    fit();
  }

  function feedbackMessage(message) {
    clearTimeout(feedback);
    $('status').textContent = message;
    feedback = setTimeout(() => { $('status').textContent = ''; }, 4200);
  }

  // Strictly client-side: block any form submission.
  $('form').addEventListener('submit', e => e.preventDefault());
  const pauseRecord = () => window.pauseRecord?.();
  mic.addEventListener('focusin', pauseRecord);
  mic.addEventListener('click', pauseRecord);

  inputs.forEach((field, i) => {
    field.addEventListener('input', () => {
      preview = false;
      if (!useExample) backup = null;
      active()[i] = field.value;
      render();
    });
    notes[i].addEventListener('input', () => {
      if (preview) {
        preview = false;
        useExample = true;
      }
      if (!useExample) backup = null;
      active()[i] = notes[i].value;
      render();
    });
    notes[i].addEventListener('blur', () => {
      if (!notes[i].value.trim() && text()) notes[i].hidden = true;
    });
  });

  $('example').onclick = () => {
    preview = false;
    if (useExample && sample.every(s => !s.trim())) sample.splice(0, sample.length, ...example);
    useExample = !useExample;
    render();
    inputs[0]?.focus();
  };

  $('clear').onclick = () => {
    if (backup) {
      personal.splice(0, personal.length, ...backup);
      backup = null;
    } else {
      backup = [...personal];
      personal.fill('');
    }
    render();
  };

  $('copy').onclick = async () => {
    const body = text();
    try {
      await navigator.clipboard.writeText(body);
      feedbackMessage('Notes copied.');
    } catch {
      const field = document.createElement('textarea');
      field.value = body;
      field.readOnly = true;
      field.style.cssText = 'position:fixed;left:0;top:0;opacity:0';
      mic.append(field);
      field.select();
      field.setSelectionRange(0, body.length);
      let ok = false;
      try { ok = document.execCommand('copy'); } catch {}
      field.remove();
      $('copy').focus({ preventScroll: true });
      feedbackMessage(ok ? 'Notes copied.' : 'Copy is unavailable. Download the .txt file instead.');
    }
  };

  $('save').onclick = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text() + '\n'], { type: 'text/plain;charset=utf-8' }));
    a.download = sideB.downloadFilename || 'public-comment.txt';
    mic.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  };

  // Calculate elapsed time from the clock even if the browser throttles updates.
  let elapsed = 0, since = null, interval;
  function tick() {
    const ms = elapsed + (since === null ? 0 : performance.now() - since);
    const s = Math.floor(ms / 1000);
    $('time').textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  }
  function pause() {
    if (since !== null) elapsed += performance.now() - since;
    since = null;
    clearInterval(interval);
    $('start').textContent = elapsed ? 'Resume' : 'Start timer';
    tick();
  }
  function reset() {
    elapsed = 0;
    since = null;
    pause();
  }
  $('open').onclick = () => {
    pauseRecord();
    reset();
    $('script').textContent = text();
    $('stage').showModal();
    $('script').scrollTop = 0;
  };
  $('start').onclick = () => {
    if (since !== null) return pause();
    since = performance.now();
    interval = setInterval(tick, 200);
    $('start').textContent = 'Pause';
  };
  $('reset').onclick = reset;
  $('close').onclick = () => $('stage').close();
  $('stage').addEventListener('close', pause);
  $('stage').addEventListener('click', e => {
    if (e.target !== $('stage')) return;
    const r = $('stage').getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) $('stage').close();
  });

  let lastWidth = 0;
  if ('ResizeObserver' in window) {
    new ResizeObserver(([entry]) => {
      if (lastWidth === entry.contentRect.width) return;
      lastWidth = entry.contentRect.width;
      fit();
    }).observe(mic);
  } else {
    window.addEventListener('resize', fit);
  }
  document.fonts.ready.then(fit);
  render();
})();
