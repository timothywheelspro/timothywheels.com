(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const records = JSON.parse($('collection-data').textContent);
  if (!records.length) return;
  const audio = $('stream'), seek = $('seek'), playButton = $('listen-now');
  const list = document.querySelector('.records');
  const rows = [...list.children];
  const links = document.querySelectorAll('[data-open]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const time = n => Math.floor(n / 60) + ':' + String(Math.floor(n % 60)).padStart(2,'0');
  const pad = n => String(n).padStart(2, '0');
  let current = 0;
  const order = () => [...list.children].map(row => Number(row.dataset.record));

  function syncTime() {
    const max = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : records[current].duration;
    const at = Math.min(max, audio.currentTime);
    $('wave').style.setProperty('--progress', (at / max * 100) + '%');
    $('elapsed').textContent = time(at);
    $('length').textContent = time(max);
    seek.max = max;
    seek.value = at;
    seek.setAttribute('aria-valuetext', time(at) + ' of ' + time(max));
  }
  function reflect() {
    const playing = !audio.paused && !audio.ended;
    document.body.classList.toggle('is-playing', playing);
    const update = (button, index) => {
      const on = index === current && playing;
      button.setAttribute('aria-label', (on ? 'Pause ' : 'Play ') + records[index].title);
      button.querySelector('use').setAttribute('href', on ? '#pause' : '#play');
    };
    update(playButton, current);
    rows.forEach((row, i) => {
      row.classList.toggle('current', i === current);
      update(row.querySelector('.row-play'), i);
    });
    if ($('counter')) $('counter').textContent = pad(order().indexOf(current) + 1) + ' / ' + pad(records.length);
    syncTime();
  }
  function draw(samples) {
    document.querySelectorAll('#wave svg').forEach(el => el.setAttribute('viewBox','0 0 '+samples.length * 4+' 100'));
    $('bars').setAttribute('d',samples.map((sample, i) => {
      const h = 6 + sample * .94;
      return 'M' + (4*i+.5) + ' ' + (50-h/2) + 'h2.7v' + h + 'h-2.7Z';
    }).join(''));
  }
  async function play() {
    $('player-error').hidden = true;
    try { await audio.play(); }
    catch (error) { if (error.name !== 'AbortError') $('player-error').hidden = false; }
  }
  function select(index, start) {
    if (index !== current) {
      audio.pause();
      current = index;
      const item = records[index];
      $('track-name').textContent = item.title;
      $('format').textContent = item.format;
      $('year').textContent = item.year;
      $('stamp').textContent = item.imprint;
      document.querySelectorAll('[data-number]').forEach(n => n.textContent = item.id);
      links.forEach(link => link.href = item.url);
      document.querySelector('.crate').setAttribute('aria-label','Open ' + item.title);
      $('art').src = item.cover;
      $('art').alt = item.alt;
      if (!reduced.matches) {
        document.querySelector('.selected-sleeve').animate([
          {transform:'translateY(-14%) rotate(-4deg)'}, {transform:'none'}
        ], {duration:420, easing:'cubic-bezier(.2,.75,.25,1)'});
      }
      $('player-error').hidden = true;
      audio.src = item.src;
      audio.setAttribute('aria-label','Listen to '+item.title);
      audio.load();
      draw(item.wave);
      reflect();
    }
    if (start) play();
  }
  function step(by, start = !audio.paused) {
    const ids = order();
    select(ids[(ids.indexOf(current) + by + ids.length) % ids.length], start);
  }
  const toggle = () => audio.paused ? play() : audio.pause();
  playButton.onclick = toggle;
  seek.oninput = () => { audio.currentTime = Number(seek.value); syncTime(); };
  for (const name of ['play','pause','loadedmetadata']) audio.addEventListener(name, reflect);
  audio.addEventListener('timeupdate', syncTime);
  audio.addEventListener('error', () => { $('player-error').hidden = false; });
  audio.addEventListener('ended', () => {
    if (current !== order().at(-1)) step(1, true);
    else reflect();
  });
  for (const [index, row] of rows.entries()) {
    row.querySelector('.row-play').onclick = () => index === current ? toggle() : select(index,true);
  }
  if (records.length > 1) {
    $('prev').onclick = () => step(-1);
    $('next').onclick = () => step(1);
    $('order').onclick = () => {
      list.append(...[...list.children].reverse());
      $('order').firstChild.textContent = (order()[0] === 0 ? 'Newest first ' : 'Oldest first ');
      reflect();
    };
    const crate = document.querySelector('.crate');
    crate.addEventListener('keydown', event => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        step(event.key === 'ArrowRight' ? 1 : -1);
      }
    });
  }
  // A mouse can lift the sleeve out of the bin. Taps and keyboard activation use the regular link.
  const bin = document.querySelector('.crate');
  const sleeve = bin.querySelector('.selected-sleeve');
  let pull;
  bin.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button || reduced.matches || event.metaKey || event.ctrlKey || event.shiftKey) return;
    pull = {start:event.clientY, height:bin.offsetHeight, distance:0};
    bin.setPointerCapture(event.pointerId);
  });
  bin.addEventListener('pointermove', event => {
    if (!pull) return;
    pull.distance = (pull.start - event.clientY) / pull.height;
    if (Math.abs(pull.distance) < .01 && !bin.classList.contains('pulling')) return;
    bin.classList.add('pulling');
    const lift = Math.min(39,Math.max(0,15 + pull.distance * 100));
    sleeve.style.transform = 'translateY(-' + lift + '%) rotate(-2deg)';
  });
  function release(event) {
    if (!pull) return;
    const canceled = event.type !== 'pointerup' || pull.distance < -.03;
    bin.classList.remove('pulling');
    sleeve.style.transform = '';
    pull = null;
    if (canceled) {
      const cancel = e => e.preventDefault();
      bin.addEventListener('click',cancel,{once:true,capture:true});
      setTimeout(() => bin.removeEventListener('click',cancel,true),0);
    }
  }
  bin.addEventListener('pointerup', release);
  bin.addEventListener('lostpointercapture',release);

  // Carry the playhead on a normal same-tab visit. No cookies, storage or server request for the timestamp.
  document.querySelectorAll('[data-open], .row-title, .row-go').forEach(link => {
    link.addEventListener('click', event => {
      if (event.defaultPrevented || event.metaKey || event.shiftKey || event.ctrlKey || event.altKey || event.button !== 0) return;
      if (link.pathname !== records[current].url || audio.currentTime < .2 || audio.ended) return;
      event.preventDefault();
      location.assign(link.pathname + '#from-collection=' + audio.currentTime.toFixed(2) + (audio.paused ? '' : ',play'));
    });
  });
  document.addEventListener('keydown', event => {
    if (event.code === 'Space' && event.target === document.body && !event.repeat && !event.altKey && !event.ctrlKey && !event.metaKey) {
      event.preventDefault(); toggle();
    }
  });
  draw(records[0].wave);
  reflect();
  audio.controls = false;
  document.body.classList.add('ready');
})();
