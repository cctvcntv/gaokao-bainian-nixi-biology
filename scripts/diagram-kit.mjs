// 生物示意图 SVG 工具箱：统一画布 720×400、柔和生物绿配色、圆角卡片、箭头与标签
export const C = {
  bg1: '#f7fbf8', bg2: '#edf7f1', ink: '#203c30', muted: '#5d786b', line: '#cfe2d7',
  green: '#3f8f6c', greenDark: '#2c6c50', greenSoft: '#e3f2e9',
  teal: '#2f8f9d', tealSoft: '#e2f3f5',
  amber: '#d9a041', amberSoft: '#fbf1dc',
  coral: '#d96b5f', coralSoft: '#fbe8e5',
  violet: '#7b6fc9', violetSoft: '#eeebfa',
  blue: '#4a7fc1', blueSoft: '#e6eefa',
  white: '#ffffff',
};
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function t(x, y, str, o = {}) {
  const { size = 13, fill = C.ink, weight = 400, anchor = 'start', opacity = 1, mono = false } = o;
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" font-weight="${weight}" text-anchor="${anchor}" opacity="${opacity}" font-family="${mono ? "'Consolas','Courier New',monospace" : "'Microsoft YaHei','PingFang SC','Noto Sans SC',sans-serif"}">${esc(str)}</text>`;
}
export function rect(x, y, w, h, o = {}) {
  const { fill = C.white, stroke = C.line, rx = 12, sw = 1, opacity = 1 } = o;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" opacity="${opacity}"/>`;
}
export function circle(cx, cy, r, o = {}) {
  const { fill = C.greenSoft, stroke = C.green, sw = 1.5, opacity = 1 } = o;
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" opacity="${opacity}"/>`;
}
export function ellipse(cx, cy, rx, ry, o = {}) {
  const { fill = C.greenSoft, stroke = C.green, sw = 1.5, opacity = 1 } = o;
  return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" opacity="${opacity}"/>`;
}
export function line(x1, y1, x2, y2, o = {}) {
  const { stroke = C.green, sw = 2, dash = '' } = o;
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
}
export function arrow(x1, y1, x2, y2, o = {}) {
  const { color = C.green, sw = 2.2, dash = '', label = '', labelPos = 0.5, offset = -6 } = o;
  const id = `ar-${Math.abs(Math.round(x1 * 3 + y1 * 7 + x2 * 11 + y2 * 13)) % 997}`;
  const mx = x1 + (x2 - x1) * labelPos; const my = y1 + (y2 - y1) * labelPos + offset;
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" marker-end="url(#${id})"${dash ? ` stroke-dasharray="${dash}"` : ''}/>` +
    `<defs><marker id="${id}" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 z" fill="${color}"/></marker></defs>` +
    (label ? t(mx, my, label, { size: 11, fill: color, anchor: 'middle', weight: 600 }) : '');
}
export function poly(points, o = {}) {
  const { stroke = C.green, fill = 'none', sw = 2, dash = '' } = o;
  return `<polyline points="${points.map((p) => p.join(',')).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
}
export function path(d, o = {}) {
  const { stroke = C.green, fill = 'none', sw = 2, dash = '' } = o;
  return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
}
export function pill(x, y, w, h, label, o = {}) {
  const { fill = C.green, textFill = C.white, size = 12, weight = 700 } = o;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}"/>` + t(x + w / 2, y + h / 2 + size * 0.35, label, { size, fill: textFill, anchor: 'middle', weight });
}
export function chip(x, y, label, fill = C.greenSoft, textFill = C.greenDark) {
  const w = Math.max(34, String(label).length * 12 + 16);
  return `<rect x="${x}" y="${y}" width="${w}" height="22" rx="11" fill="${fill}"/>` + t(x + w / 2, y + 15, label, { size: 11, fill: textFill, anchor: 'middle', weight: 600 });
}
/** 圆角信息卡：title + 多行正文；返回 svg 片段 */
export function box(x, y, w, h, title, lines = [], o = {}) {
  const { accent = C.green, soft = C.greenSoft, size = 12, titleSize = 13, align = 'start' } = o;
  const lh = o.lh || 17;
  let s = rect(x, y, w, h, { fill: C.white, stroke: accent, sw: 1.2, rx: 12 });
  s += `<rect x="${x}" y="${y}" width="6" height="${h}" rx="3" fill="${accent}"/>`;
  if (title) s += t(x + 16, y + 20, title, { size: titleSize, fill: accent, weight: 700 });
  lines.forEach((ln, i) => {
    const text = Array.isArray(ln) ? ln[0] : ln;
    const color = Array.isArray(ln) ? ln[1] : C.ink;
    const yy = y + (title ? 40 : 20) + i * lh;
    s += t(x + 16, yy, text, { size, fill: color, weight: Array.isArray(ln) ? 600 : 400 });
  });
  return s;
}
export function svgDoc({ title, subtitle = '', accent = C.green, body, footer = '百日逆袭 · 高中生物 · 一张图看懂' }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 400" width="720" height="400" role="img" aria-label="${esc(title)}">
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.bg1}"/><stop offset="1" stop-color="${C.bg2}"/></linearGradient>
  <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="${accent}" opacity="0.10"/></pattern>
  <filter id="sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#274c3b" flood-opacity="0.10"/></filter>
</defs>
<rect width="720" height="400" fill="url(#bg)"/>
<rect width="720" height="400" fill="url(#dots)"/>
<rect x="0" y="0" width="720" height="66" fill="${C.white}" opacity="0.72"/>
<rect x="0" y="64" width="720" height="2" fill="${accent}" opacity="0.35"/>
<circle cx="30" cy="30" r="7" fill="${accent}" opacity="0.9"/>
${t(46, 35, title, { size: 19, weight: 700, fill: C.ink })}
${subtitle ? t(46, 54, subtitle, { size: 11.5, fill: C.muted }) : ''}
${t(700, 391, footer, { size: 10, fill: C.muted, anchor: 'end', opacity: 0.78 })}
<g>${body}</g>
</svg>`;
}
export const DEF = { C, t, rect, circle, ellipse, line, arrow, poly, path, pill, chip, box, svgDoc, esc };
