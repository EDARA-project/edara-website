(() => {
  const picture = document.querySelector('.collage .vision');
  if (!picture) return;

  // Use the same coordinates as the authoring illustration. The origin of
  // the bird is the point where its feet meet the top edge of the photo.
  function svg(parent, name, attributes = {}) {
    const element = document.createElementNS('http://www.w3.org/2000/svg', name);
    for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
    parent.append(element);
    return element;
  }
  const scene = svg(picture.closest('.collage'), 'svg', {
    class: 'parrot',
    'aria-hidden': 'true',
    viewBox: '0 0 620 540',
  });
  const perch = svg(scene, 'g');
  const shadow = svg(perch, 'ellipse', { cx: -11, cy: 1, rx: 32, ry: 3, fill: '#081329', opacity: 0 });
  const bird = svg(perch, 'g', { class: 'macaw', fill: '#023572' });
  const feet = svg(bird, 'g');
  const legs = svg(feet, 'g', { transform: 'translate(-3 0)' });
  svg(legs, 'path', { d: 'M-12 -26L-5 -23L-14 -1H-19Z M5 -19L11 -19L7 -1H2Z' });
  const grip = 'M-26 4Q-26 -3.4 -16 -3.4Q-9 -3 -8 3Q-12 0 -16 0Q-19 0 -20 4Q-21 1 -19 0Q-24 0 -26 4Z';
  svg(legs, 'path', { d: grip });
  svg(legs, 'path', { d: grip, transform: 'translate(21 0)' });

  const torso = svg(bird, 'g');
  const tail = svg(torso, 'path');
  const breast = svg(torso, 'path', { fill: '#D32028' });
  const beak = svg(torso, 'path', {
    d: 'M-54.2272 -77.5372C-51.9813 -74.3848 -50.2534 -71.0696 -47.1269 -67.9246C-45.9725 -74.5254 -44.4407 -92.5629 -49.2544 -95.0271C-53.2097 -97.051 -65.0349 -84.2527 -58.1825 -70.9845C-57.1946 -73.519 -56.2326 -75.443 -54.2272 -77.5372Z',
  });
  const wing = svg(torso, 'path');

  const svgTransform = (el, v) => el.setAttribute('transform', v);
  const radians = (deg) => (deg * Math.PI) / 180;
  const clamp = (t) => Math.max(0, Math.min(1, t));
  const ease = (t) => {
    const u = clamp(t);
    return u * u * (3 - 2 * u);
  };

  // The logo is reflected about x = 339 and scaled by 0.37 with the
  // feet at y = 508. Only the first three wing shapes are hand-drawn.
  // Straight lines in the final outline are expressed as cubic curves.
  const frames = [
    'M-4.32 -63.69C-6 -56 -5 -49 -3 -44C-1 -39 1 -35 4 -32C9.25 -28 16.15 -24.45 22.05 -22.45C19.6 -25.45 16.6 -29.55 14.7 -33.45C19.15 -29.45 22.6 -25.9 27.6 -22.35C33.05 -18.35 40.5 -15.8 48.95 -15.25C40.6 -21.25 33.6 -27.8 27.25 -35.7C39.6 -26.15 52.5 -12.7 70.05 -16.95C59.7 -22.5 49.25 -30.05 41.35 -39.05C47.8 -34.5 53.25 -30.5 58.8 -27.95C69.25 -22.4 77.25 -22.85 85.8 -26.2C52 -32 45 -62 21 -72C16 -74 9 -75 5.5 -74.5C2 -70 0 -66 -4.32 -63.69Z',
    'M-4.32 -63.69C-3 -54 1 -46 5 -41C9 -36 13 -32 17 -29C23 -25 30 -23 38 -24C33 -27 28 -30 23 -34C29 -31 36 -26 43 -25C52 -22 64 -22 74 -26C63 -30 53 -35 41 -44C64 -34 86 -23 101 -42C84 -44 74 -47 59 -54C65.41 -48.18 72.53 -46.63 79.95 -47.05C94.83 -46.53 108.22 -54.58 115.15 -68.31C80 -66 57 -72 30 -77C20 -79 10 -79 5 -74C2 -70 0 -66 -4.32 -63.69Z',
    'M-4.32 -63.69C0.07 -54.38 4.46 -45.07 8.85 -35.75C11.58 -30.18 14.3 -24.59 17.03 -19.02C26.18 -17.91 35.39 -19.7 43.7 -23.77C37.94 -27.14 32.19 -30.51 26.43 -33.88C34.51 -31.64 41.9 -28.89 50.11 -28.62C65.03 -28.13 79.14 -35.07 90.3 -46.19C74.44 -47.04 59.52 -47.71 44.21 -50.81C73.2 -52 101.18 -47.43 115.54 -82.42C99.53 -78.18 83.7 -74.35 67.22 -72.73C75.46 -76.12 83.59 -77.43 91.31 -81.16C107.29 -87.05 118.49 -102.26 120.7 -121.26C90.87 -104.37 64.63 -91.64 31.91 -85.73C27 -82 20 -82 13 -78C6 -73 2 -68 -4.32 -63.69Z',
    'M-4.3216 -63.6918C3.48417 -56.42993 11.28993 -49.16807 19.0957 -41.9062C23.87733 -37.59323 28.65897 -33.28027 33.4406 -28.9673C43.6896 -31.3094 53.0617 -36.4524 60.7022 -43.4343C53.3725 -44.511 46.0428 -45.5877 38.7131 -46.6644C48.1777 -47.5339 57.0725 -47.6523 66.0302 -50.4495C82.3102 -55.5333 95.275 -67.414 103.6777 -82.1844C86.2581 -77.0895 69.9152 -72.1833 52.3624 -69.449C83.2907 -81.3741 115.0293 -87.4051 119.0364 -126.1811C103.1264 -116.1726 87.2904 -106.6155 70.0114 -98.938C77.7962 -105.2502 86.1582 -109.5237 93.2659 -115.958C108.5987 -127.5316 115.699 -146.2203 111.8362 -165.1939C85.1555 -137.9619 60.9945 -116.0431 27.5835 -98.2165C23.0362 -95.7893 20.6164 -92.4075 18.2188 -88.2006C12.5578 -78.2661 5.1504 -69.7006 -4.3253 -63.6918Z',
  ].map((d) => d.match(/-?\d+(?:\.\d+)?/g).map(Number));

  function drawBody(gaze, fan, lift) {
    // The red shoulder keeps the cutout from the logo at every wing angle.
    const theta = gaze * 0.72;
    const c = Math.cos(radians(theta)),
      s = Math.sin(radians(theta));
    const turn = (x, y) => {
      const px = -17 + c * (x + 17) - s * (y + 69);
      const py = -69 + s * (x + 17) + c * (y + 69);
      return px.toFixed(4) + ' ' + py.toFixed(4);
    };
    svgTransform(beak, 'rotate(' + theta + ' -17 -69)');
    const face = [
      [-30.8654, -101.2431],
      [-47.4932, -97.0769],
      [-47.5894, -93.1697],
      [-44.6405, -91.7785],
      [-42.0172, -89.5067],
      [-38.1877, -87.0758],
      [-35.2758, -83.7495],
      [-35.3424, -78.995],
      [-35.4312, -72.6939],
      [-39.8453, -67.4917],
      [-45.9133, -65.6417],
      [-37.7511, -35.2721],
    ].map((point) => turn(...point)).join(' ');
    breast.setAttribute(
      'd',
      'M9.4794 -6.8006' +
        'L5.8016 -24.8751' +
        'C8.7949 -20.4684 12.0472 -17.2013 16.2282 -14.1414' +
        'C24.753 -7.9032 32.4453 -0.8806 37.9176 7.8588' +
        'C38.2062 -2.2607 35.5866 -11.2443 32.4379 -20.2242' +
        'C29.9737 -27.2468 28.0793 -32.6747 26.3847 -35.3313' +
        'L-4.3216 -63.6881' +
        'C-8.4397 -61.0759 -12.839 -58.8707 -17.9561 -57.6275' +
        'C-10.4303 -62.5707 -3.4558 -67.5509 2.4679 -74.9102' +
        'C-8.7357 -86.7983 ' + face + ' -18.5703 -18.9218 9.4831 -6.7969Z',
    );

    // Follow the body at the root and let the two feather tips trail.
    const f = -fan;
    tail.setAttribute(
      'd',
      'M9.4794 -6.8006C14.763 14.5447 ' + (24.8566 + f*.29) + ' 39.8157 ' + (44.4592 + f*.67) + ' ' + (52.0183 - f*.36) +
        'C' + (39.3273 + f*.48) + ' 39.0757 34.3693 26.4217 31.8607 12.5134' +
        'C42.1393 37.481 ' + (57.498 + f*.68) + ' 68.2132 ' + (81.1669 + f) + ' ' + (82.51 - .73*f) +
        'C' + (63.5845 + f*.57) + ' 45.9651 55.6443 13.6604 32.4379 -20.2279' +
        'C35.5533 -11.2147 38.2099 -2.2644 37.9176 7.8551' +
        'C32.4416 -0.8843 24.7493 -7.9069 16.2282 -14.1451' +
        'C12.0472 -17.205 8.7949 -20.4721 5.8016 -24.8788' +
        'L9.4794 -6.8043Z',
    );
    feathers(lift);
  }

  function feathers(lift) {
    const frame = clamp(lift) * 3;
    const i = Math.min(2, Math.floor(frame));
    const a = frames[Math.max(0, i - 1)],
      b = frames[i];
    const c = frames[i + 1],
      d = frames[Math.min(3, i + 2)];
    const f = frame - i,
      f2 = f * f,
      f3 = f * f2;
    const k1 = (-f + 2 * f2 - f3) / 2,
      k2 = 1 + (-5 * f2 + 3 * f3) / 2;
    const k3 = (f + 4 * f2 - 3 * f3) / 2,
      k4 = (-f2 + f3) / 2;
    let path = '';
    for (let n = 0; n < b.length; n++) {
      const v = k1 * a[n] + k2 * b[n] + k3 * c[n] + k4 * d[n];
      path += (n === 0 ? 'M' : n === 2 ? 'C' : ' ') + Math.round(v * 10000) / 10000;
    }
    wing.setAttribute('d', path + 'Z');
  }

  const track = (time, keys) => {
    if (time <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) {
      const [end, y] = keys[i],
        [start, x] = keys[i - 1];
      if (time <= end) return x + (y - x) * ease((time - start) / (end - start));
    }
    return keys[keys.length - 1][1];
  };

  let lastPose = '';
  function pose({ x = 0, y = 0, size = 1, pitch = 0, bend = 0, gaze = 0, fan = 0, lift = 0, tuck = 0 }) {
    const stamp = [x, y, size, pitch, bend, gaze, fan, lift, tuck].join(',');
    if (lastPose === stamp) return;
    lastPose = stamp;
    svgTransform(bird, 'translate(' + x + ' ' + y + ') scale(' + size + ')');
    svgTransform(torso, 'translate(0 ' + bend + ') rotate(' + pitch + ' 0 -12)');
    svgTransform(feet, 'translate(' + tuck * 10 + ' ' + -tuck * 13 + ') rotate(' + -22 * tuck + ' -10 0)');
    shadow.setAttribute('opacity', (clamp(1 + y / 38) * 0.27).toFixed(2));
    drawBody(gaze, fan, lift);
  }

  // The feet stay planted. Unlock the wrist, open the feathers, then
  // settle the primaries. At full lift the head and tail line up with
  // the logo before the shorter second beat.
  function flutter(t) {
    const lift = track(t, [
      [0, 0],
      [0.38, 0],
      [0.55, 0.08],
      [0.9, 1],
      [1.035, 1],
      [1.29, 0.2],
      [1.56, 0.84],
      [1.81, 0.1],
      [1.9, 0.13],
      [2.18, 0],
    ]);
    const pitch = track(t, [
      [0, 0],
      [0.5, -4],
      [0.9, 0],
      [1.035, 0],
      [1.32, -3],
      [1.61, 1],
      [1.9, -2],
      [2.34, 0],
    ]);
    const bend = track(t, [
      [0, 0],
      [0.47, 3.8],
      [0.9, -2.5],
      [1.29, 3.4],
      [1.57, -1.7],
      [1.87, 3.2],
      [2.26, 0],
    ]);
    const fan = track(t, [
      [0, 0],
      [0.52, -3],
      [0.9, 0],
      [1.035, 0],
      [1.36, -6],
      [1.7, 3],
      [1.96, -5],
      [2.37, 1],
      [2.62, 0],
    ]);
    const gaze = track(t, [
      [0, 0],
      [0.49, -7],
      [0.9, 0],
      [1.035, 0],
      [1.8, -1],
      [2.25, -8],
      [2.54, -8],
      [2.83, 0],
    ]);
    pose({ pitch, bend, fan, gaze, lift });
  }

  const smallPerch = matchMedia('(max-width: 575px)');
  function arrive(t) {
    const compactFlight = smallPerch.matches;
    const approach = clamp(t / 1.48);
    const drift = Math.pow(1 - approach, compactFlight ? 2.85 : 1.94);
    const x = (compactFlight ? 154 : 225) * drift;
    const y = track(t, [
      [0, -45],
      [0.25, -48],
      [0.54, -39],
      [0.78, -43],
      [1.08, -25],
      [1.18, -21],
      [1.48, 0],
    ]);
    const size = 0.54 + 0.46 * ease(approach ** (compactFlight ? 2.45 : 1.55));
    const pitch = track(t, [
      [0, -24],
      [0.85, -19],
      [1.15, 0],
      [1.24, 0],
      [1.43, 4],
      [1.56, -4],
      [1.86, 1.5],
      [2.17, 0],
    ]);
    const bend = track(t, [
      [0, 0],
      [1.39, -3],
      [1.5, 0],
      [1.57, 5],
      [1.8, -1.2],
      [2.17, 0],
    ]);
    const tuck = 1 - ease((t - 0.97) / 0.41);
    const gaze = track(t, [
      [0, 14],
      [0.94, 10],
      [1.15, 0],
      [1.24, 0],
      [1.42, -7],
      [1.65, -11],
      [1.95, -4],
      [2.25, -4],
      [2.49, 0],
    ]);
    const lift = track(t, [
      [0, 0.96],
      [0.27, 0.1],
      [0.55, 1],
      [0.82, 0.14],
      [1.15, 1],
      [1.24, 1],
      [1.5, 0.4],
      [1.73, 0.54],
      [2.07, 0.01],
      [2.18, 0.05],
      [2.39, 0],
    ]);
    const fan = track(t, [
      [0, -17],
      [0.72, -15],
      [1.15, 0],
      [1.24, 0],
      [1.46, 1],
      [1.58, -3],
      [1.92, 4],
      [2.35, 0],
    ]);
    pose({ x, y, size, pitch, bend, tuck, gaze, lift, fan });
  }

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const waitTime = 1,
    contactTime = 2,
    firstFlap = 8,
    interval = 12;
  let loaded = false,
    visible = true,
    looking = false;
  let elapsed = 0,
    previous = 0,
    attention = 0,
    frame = 0;

  function animate() {
    // At 1 s the flight starts. The feet reach the photo at 2 s,
    // before the knees and the primaries have finished settling.
    const flight = (elapsed - waitTime) / (contactTime - waitTime);
    if (flight < 0) {
      bird.setAttribute('opacity', '0');
      shadow.setAttribute('opacity', '0');
      return;
    }
    const phase = flight * 1.48;
    if (phase < 2.5) {
      bird.setAttribute('opacity', ease(flight / 0.11));
      arrive(phase);
      return;
    }
    if (bird.hasAttribute('opacity')) bird.removeAttribute('opacity');
    const beat = (elapsed - firstFlap + interval) % interval;
    if (beat < 2.85) {
      flutter(beat);
      return;
    }
    const lookAtCard = track(beat, [
      [0, 0],
      [8.2, 0],
      [8.58, 1],
      [9, 1],
      [9.54, 0],
    ]);
    const glance =
      Math.max(lookAtCard * 0.63, ease(attention)) *
      ease((beat - 2.85) / 0.38) *
      ease((interval - beat) / 0.4) *
      ease((phase - 2.5) / 0.5);
    pose({ gaze: -16 * glance, pitch: -2 * glance, fan: 2 * glance });
  }

  function tick(now) {
    const dt = Math.max(0, (now - previous) / 1000);
    previous = now;
    elapsed += dt;
    attention = elapsed > 2.7 ? clamp(attention + dt * (looking ? 3.5 : -2.7)) : 0;
    animate();
    frame = requestAnimationFrame(tick);
  }

  function run() {
    cancelAnimationFrame(frame);
    if (motion.matches) {
      bird.removeAttribute('opacity');
      pose({});
      return;
    }
    animate();
    if (loaded && visible && !document.hidden) {
      previous = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }

  picture.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse') looking = true;
  });
  picture.addEventListener('pointerleave', () => {
    looking = false;
  });
  picture.addEventListener('focus', () => {
    looking = true;
  });
  picture.addEventListener('blur', () => {
    looking = false;
  });
  motion.addEventListener('change', () => {
    elapsed = 0;
    attention = 0;
    lastPose = '';
    run();
  });
  document.addEventListener('visibilitychange', run);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      run();
    }).observe(scene.closest('.collage'));
  }

  run();
  function ready() {
    document.fonts.ready.then(() => {
      loaded = true;
      run();
    });
  }
  if (document.readyState === 'complete') ready();
  else window.addEventListener('load', ready, { once: true });
})();
