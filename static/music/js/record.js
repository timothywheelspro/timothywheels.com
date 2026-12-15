(() => {
  'use strict';
  const dataEl = document.getElementById('track-data');
  if (!dataEl) return;
  const track = JSON.parse(dataEl.textContent || '{}');
  const $ = id => document.getElementById(id);
  const song = $('song'), lyricPanel = $('lyrics'), lp = $('lp');
  if (!song || !lp) return;

  const trackTitle = track.title || 'Track';
  const cues = Array.isArray(track.cues) ? track.cues : [];
  const amplitudes = Array.isArray(track.audio?.amplitudes) ? track.audio.amplitudes : [];
  const fallbackDuration = Number(track.audio?.durationSeconds) || 120;
  const lyricsEnd = Number(track.audio?.lyricsEndSeconds) || fallbackDuration;
  const chapters = new Map(
    (Array.isArray(track.chapters) ? track.chapters : []).map(ch => [ch.cueIndex, ch.name])
  );

  const time = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  const duration = () => Number.isFinite(song.duration) && song.duration > 0 ? song.duration : fallbackDuration;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const icon = (button, id) => {
    const use = button.querySelector('use');
    if (use) use.setAttribute('href', '#' + id);
  };
  const quote = $('caption') ? $('caption').textContent : '';
  let line = -1, scrollLock = 0, frame, outOfView = false, dragging = false;
  const lyrics = [], cuts = [];
  const buttons = document.querySelectorAll('[data-play]');
  const showMini = () => { if ($('mini')) $('mini').hidden = !outOfView || song.paused; };

  if ('IntersectionObserver' in window && document.querySelector('.player')) {
    new IntersectionObserver(([entry]) => {
      outOfView = !entry.isIntersecting && entry.boundingClientRect.bottom <= 0;
      showMini();
    }).observe(document.querySelector('.player'));
  }

  async function play() {
    if ($('failure')) $('failure').hidden = true;
    try { await song.play(); }
    catch (e) { if (e.name !== 'AbortError' && $('failure')) $('failure').hidden = false; }
  }
  window.pauseRecord = () => song.pause();
  const toggle = () => song.paused ? play() : song.pause();
  function seek(s) {
    song.currentTime = Math.max(0, Math.min(duration(), s));
    update();
  }
  function cue(at) {
    scrollLock = 0;
    seek(at);
    play();
  }
  function centerLyric() {
    if (!lyricPanel || !lyricPanel.open || performance.now() < scrollLock) return;
    const view = $('lines');
    if (!view) return;
    view.scrollTo({
      top: line < 0 || !lyrics[line] ? 0 : lyrics[line].offsetTop - view.offsetTop - view.clientHeight * 0.38,
      behavior: reduced.matches ? 'instant' : 'smooth'
    });
  }
  function update() {
    const s = song.currentTime, len = duration();
    if ($('wave')) $('wave').style.setProperty('--progress', (s / len * 100) + '%');
    if ($('position')) $('position').textContent = time(s);
    if ($('length')) $('length').textContent = time(len);
    if ($('seek')) {
      $('seek').max = len;
      $('seek').value = s;
      $('seek').setAttribute('aria-valuetext', time(s) + ' of ' + time(len));
    }
    if ($('lyricTime')) $('lyricTime').textContent = time(s) + ' / ' + time(len);
    let index = -1;
    for (let i = 0; i < cues.length && s >= cues[i][0] - 0.035; i++) index = i;
    if (s >= lyricsEnd) index = -1;
    if (line !== index) {
      lyrics[line]?.classList.remove('on');
      line = index;
      const current = lyrics[line];
      current?.classList.add('on');
      if ($('caption')) $('caption').textContent = current ? '“' + current.textContent + '”' : quote;
      cuts.forEach(([btn, start], i) =>
        btn.classList.toggle('on', line >= start && line < (cuts[i + 1]?.[1] ?? cues.length))
      );
      centerLyric();
    }
    if (song.paused || dragging) rotate();
  }
  function rotate() {
    if ($('rotation') && (!reduced.matches || dragging)) {
      $('rotation').style.transform = 'rotate(' + (song.currentTime * 200) + 'deg)';
    }
  }
  function animate() {
    rotate();
    if (!reduced.matches && !song.paused && !document.hidden) frame = requestAnimationFrame(animate);
  }
  function reflect() {
    cancelAnimationFrame(frame);
    lp.classList.toggle('spinning', !song.paused);
    for (const btn of buttons) {
      btn.setAttribute('aria-label', (song.paused ? 'Play ' : 'Pause ') + trackTitle);
      icon(btn, song.paused ? 'play' : 'pause');
    }
    if ($('platter')) $('platter').setAttribute('aria-label', song.paused ? 'Play record' : 'Pause record');
    showMini();
    update();
    if (!song.paused) animate();
  }

  if ($('bars') && amplitudes.length) {
    const viewW = Math.max(amplitudes.length * 4, 1);
    document.querySelectorAll('#wave svg').forEach(svg => svg.setAttribute('viewBox', '0 0 ' + viewW + ' 100'));
    $('bars').setAttribute('d', amplitudes.map((v, i) => {
      const h = 6 + v * 0.94;
      return 'M' + (4 * i + 0.5) + ' ' + (50 - h / 2) + 'h2.7v' + h + 'h-2.7Z';
    }).join(''));
  }

  buttons.forEach(btn => { btn.onclick = toggle; });
  if ($('seek')) $('seek').oninput = e => seek(Number(e.target.value));
  if ($('verse') && cues.length) $('verse').onclick = () => cue(cues[0][0]);
  if ($('hideMini')) $('hideMini').onclick = window.pauseRecord;

  song.addEventListener('timeupdate', update);
  song.addEventListener('loadedmetadata', update);
  ['play', 'pause', 'ended'].forEach(e => song.addEventListener(e, reflect));
  document.addEventListener('visibilitychange', reflect);
  reduced.addEventListener?.('change', reflect);

  function volume() {
    if (!$('level') || !$('mute')) return;
    const v = song.muted ? 0 : song.volume * 100;
    $('level').value = v;
    $('level').style.setProperty('--volume', v + '%');
    $('mute').setAttribute('aria-label', v ? 'Mute' : 'Unmute');
    icon($('mute'), v ? 'speaker' : 'quiet');
  }
  if ($('mute')) {
    $('mute').onclick = () => {
      if (!song.volume) { song.volume = 0.85; song.muted = false; }
      else song.muted = !song.muted;
      volume();
    };
  }
  if ($('level')) {
    $('level').oninput = e => {
      song.muted = false;
      song.volume = Number(e.target.value) / 100;
      volume();
    };
  }
  song.addEventListener('volumechange', volume);
  try { song.volume = 0.85; } catch {}
  if (song.volume === 1 && $('level')) $('level').hidden = true;
  volume();

  function flip() {
    const flipped = lp.classList.toggle('flipped');
    if ($('front')) $('front').inert = flipped;
    if ($('back')) $('back').inert = !flipped;
    if ($('flip')) {
      $('flip').setAttribute('aria-pressed', String(flipped));
      $('flip').lastElementChild.textContent = flipped ? 'Back to the cover' : 'Flip the sleeve';
      if (flipped && document.activeElement === $('front')) $('flip').focus({ preventScroll: true });
    }
  }
  if ($('front')) $('front').onclick = flip;
  if ($('flip')) $('flip').onclick = flip;
  if ($('back')) {
    $('back').addEventListener('keydown', e => {
      if (e.key === 'Escape' && lp.classList.contains('flipped')) {
        flip();
        $('flip')?.focus({ preventScroll: true });
      }
    });
  }

  const disc = $('platter');
  if (disc) {
    let scrub = null, ignoreClick = false;
    disc.addEventListener('pointerdown', e => {
      if (e.button || !e.isPrimary) return;
      ignoreClick = false;
      disc.setPointerCapture(e.pointerId);
      scrub = { y: e.clientY, x: e.clientX, seconds: song.currentTime, running: !song.paused };
    });
    disc.addEventListener('pointermove', e => {
      if (!scrub) return;
      const dy = e.clientY - scrub.y;
      const dx = e.clientX - scrub.x;
      if (!dragging && Math.hypot(dy, dx) < 6) return;
      if (!dragging) { dragging = true; ignoreClick = true; song.pause(); }
      seek(scrub.seconds + (dy + dx * 0.32) / disc.clientHeight * duration());
    });
    function release() {
      if (dragging && scrub?.running) play();
      if (dragging) setTimeout(() => { ignoreClick = false; }, 150);
      scrub = null;
      dragging = false;
    }
    disc.addEventListener('pointerup', release);
    disc.addEventListener('pointercancel', release);
    disc.onclick = () => { if (!ignoreClick) toggle(); ignoreClick = false; };
    disc.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); seek(song.currentTime + 5); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); seek(song.currentTime - 5); }
      else if (e.key === 'Home') { e.preventDefault(); seek(0); }
      else if (e.key === 'End') { e.preventDefault(); seek(duration()); }
    });
  }

  cues.forEach(([at, words], i) => {
    if (chapters.has(i)) {
      const name = chapters.get(i);
      const title = document.createElement('h3');
      title.textContent = name;
      $('lines')?.append(title);
      const cut = document.createElement('button');
      cut.type = 'button';
      const labelSpan = document.createElement('span');
      labelSpan.textContent = name;
      const timeEl = document.createElement('time');
      timeEl.textContent = time(at);
      cut.append(labelSpan, timeEl);
      cut.onclick = () => cue(at);
      $('cuts')?.append(cut);
      cuts.push([cut, i]);
    }
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = words;
    btn.title = 'Play from ' + time(at);
    btn.onclick = () => cue(at);
    $('lines')?.append(btn);
    lyrics.push(btn);
  });

  if ($('lines')) {
    ['wheel', 'touchstart', 'keydown'].forEach(type =>
      $('lines').addEventListener(type, () => { scrollLock = performance.now() + 5500; }, { passive: true })
    );
  }
  document.querySelectorAll('[data-lyrics]').forEach(btn => {
    btn.onclick = () => {
      if (!lyricPanel) return;
      scrollLock = 0;
      lyricPanel.showModal();
      centerLyric();
    };
  });
  if ($('closeLyrics') && lyricPanel) {
    $('closeLyrics').onclick = () => lyricPanel.close();
    lyricPanel.addEventListener('click', e => {
      const r = lyricPanel.getBoundingClientRect();
      if (e.target === lyricPanel && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) {
        lyricPanel.close();
      }
    });
  }

  const print = $('printCue');
  if (print && cues[print.dataset.cue]) {
    const playLine = () => cue(cues[print.dataset.cue][0]);
    print.onclick = playLine;
    if ($('hearLine')) $('hearLine').onclick = playLine;
  }

  document.addEventListener('keydown', e => {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.target.closest('input,textarea,button,a,#mic')) return;
    if (e.code === 'Space' && !e.repeat) { e.preventDefault(); toggle(); }
  });

  reflect();
  const fromCollection = /^#from-collection=([0-9]+(?:\.[0-9]+)?)(,play)?$/.exec(location.hash);
  if (fromCollection) {
    history.replaceState(history.state, '', location.pathname + location.search);
    const resume = () => {
      seek(Number(fromCollection[1]));
      if (fromCollection[2] && document.referrer === location.origin + '/music/') {
        // Some browsers require a fresh tap. Leave the playhead ready if autoplay is blocked.
        song.play().catch(() => {});
      }
    };
    if (song.readyState >= 1) resume();
    else song.addEventListener('loadedmetadata', resume, {once:true});
  }
  song.controls = false;
  document.body.classList.add('player-ready');
})();
