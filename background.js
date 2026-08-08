// ── Gera o ícone Gemini via canvas ─────────────────────────────────────────
function buildIcon(size) {
  const canvas = new OffscreenCanvas(size, size);
  const ctx    = canvas.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;
  const r  = size / 2;

  // Fundo: gradiente escuro azul-marinho
  const bg = ctx.createLinearGradient(0, 0, size, size);
  bg.addColorStop(0, '#0d1117');
  bg.addColorStop(1, '#161b2e');
  ctx.fillStyle = bg;
  roundRect(ctx, 0, 0, size, size, size * 0.22);
  ctx.fill();

  // Estrela 4 pontas — estilo Gemini
  const s = r * 0.74;
  const starGrad = ctx.createLinearGradient(cx - s, cy - s, cx + s, cy + s);
  starGrad.addColorStop(0,    '#7dd3fc'); // azul claro
  starGrad.addColorStop(0.45, '#a78bfa'); // roxo
  starGrad.addColorStop(1,    '#f472b6'); // rosa

  // Brilho/glow atrás da estrela
  ctx.shadowColor = '#a78bfa';
  ctx.shadowBlur  = size * 0.25;
  ctx.fillStyle   = starGrad;

  ctx.beginPath();
  ctx.moveTo(cx, cy - s);
  ctx.quadraticCurveTo(cx + s * 0.13, cy - s * 0.13, cx + s, cy);
  ctx.quadraticCurveTo(cx + s * 0.13, cy + s * 0.13, cx, cy + s);
  ctx.quadraticCurveTo(cx - s * 0.13, cy + s * 0.13, cx - s, cy);
  ctx.quadraticCurveTo(cx - s * 0.13, cy - s * 0.13, cx, cy - s);
  ctx.closePath();
  ctx.fill();

  return ctx.getImageData(0, 0, size, size);
}

function roundRect(ctx, x, y, w, h, rad) {
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y,     x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h,     x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y,         x + rad, y);
  ctx.closePath();
}

function applyIcon() {
  try {
    chrome.action.setIcon({
      imageData: {
        16:  buildIcon(16),
        32:  buildIcon(32),
        48:  buildIcon(48),
        128: buildIcon(128)
      }
    });
  } catch (_) {}
}

// Aplica o ícone ao instalar e ao iniciar o browser
chrome.runtime.onInstalled.addListener(applyIcon);
chrome.runtime.onStartup.addListener(applyIcon);

// ── Abre o side panel ao clicar no ícone ───────────────────────────────────
chrome.action.onClicked.addListener((tab) => {
  chrome.sidePanel.open({ windowId: tab.windowId });
});
