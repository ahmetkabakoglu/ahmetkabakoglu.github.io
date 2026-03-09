(() => {
  const canvas = document.getElementById('ambient-canvas');
  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let t = 0;
  const DPR = Math.min(window.devicePixelRatio || 1, 1.8);

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * DPR);
    canvas.height = Math.floor(height * DPR);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }

  function ribbon(y, amp, freq, speed, alpha, color, thickness) {
    ctx.beginPath();
    for (let x = -40; x <= width + 40; x += 6) {
      const yy = y + Math.sin(x * freq + t * speed) * amp + Math.cos(x * freq * 0.55 + t * speed * 0.7) * amp * 0.32;
      if (x === -40) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.lineWidth = thickness;
    ctx.strokeStyle = `rgba(${color}, ${alpha})`;
    ctx.shadowBlur = 10;
    ctx.shadowColor = `rgba(${color}, ${alpha * 1.2})`;
    ctx.stroke();
    ctx.shadowBlur = 0;
  }

  function particle(x, y, size, alpha, color) {
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${color}, ${alpha})`;
    ctx.shadowBlur = 8;
    ctx.shadowColor = `rgba(${color}, ${alpha})`;
    ctx.fill();
    ctx.shadowBlur = 0;
  }

  function glow(x, y, r, color, alpha) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${color}, ${alpha})`);
    g.addColorStop(1, `rgba(${color}, 0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  function render() {
    ctx.clearRect(0, 0, width, height);

    glow(width * 0.18, height * 0.23, 180, '0, 174, 255', 0.06);
    glow(width * 0.79, height * 0.18, 170, '120, 88, 255', 0.05);
    glow(width * 0.5, height * 0.82, 220, '0, 126, 255', 0.03);

    ribbon(height * 0.24, 8, 0.006, 0.48, 0.11, '88, 107, 255', 2.1);
    ribbon(height * 0.54, 10, 0.007, 0.4, 0.09, '0, 190, 255', 2.4);
    ribbon(height * 0.83, 7, 0.0055, 0.35, 0.07, '92, 122, 255', 1.8);

    for (let i = 0; i < 22; i++) {
      const px = (width / 21) * i + Math.sin(t * 0.42 + i) * 6;
      const py = (height / 22) * ((i * 7) % 22) + Math.cos(t * 0.58 + i * 0.8) * 5;
      particle(px, py, i % 3 === 0 ? 1.8 : 1.2, 0.42, i % 2 === 0 ? '110, 214, 255' : '182, 166, 255');
    }

    t += 0.012;
    requestAnimationFrame(render);
  }

  resize();
  render();
  window.addEventListener('resize', resize);

  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  const socialButtons = document.querySelectorAll('.social-btn');
  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;
  let rx = mx;
  let ry = my;
  let cursorColor = '168,208,255';

  window.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top = my + 'px';
  });

  function animateCursor() {
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
    dot.style.background = `rgb(${cursorColor})`;
    dot.style.boxShadow = `0 0 16px rgba(${cursorColor}, 0.75)`;
    ring.style.borderColor = `rgba(${cursorColor}, 0.48)`;
    ring.style.boxShadow = `0 0 34px rgba(${cursorColor}, 0.22)`;
    ring.style.background = `rgba(${cursorColor}, 0.05)`;
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  socialButtons.forEach((el) => {
    const activate = () => {
      socialButtons.forEach((btn) => btn.classList.remove('is-hovered'));
      el.classList.add('is-hovered');
      ring.classList.add('active');
      cursorColor = el.dataset.cursorColor || getComputedStyle(el).getPropertyValue('--hover-rgb').trim() || '255,255,255';
    };
    const deactivate = () => {
      el.classList.remove('is-hovered');
      ring.classList.remove('active');
      cursorColor = '168,208,255';
    };

    el.addEventListener('pointerenter', activate);
    el.addEventListener('pointerleave', deactivate);
    el.addEventListener('focus', activate);
    el.addEventListener('blur', deactivate);
  });
})();
