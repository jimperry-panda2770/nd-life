// Puts the saved colors and text size on the page before anything is drawn, so the wrong colors never flash.
{
  let s = {}; try { s = JSON.parse(localStorage.getItem('nd-life.save'))?.set || {}; } catch { /* starts with the usual look */ }
  const d = document.documentElement, was = s.hc || s.theme === 'evening' || s.theme === 'fantastic' ? 'dark' : 'system';
  Object.assign(d.dataset, { c: String(s.theme || 'meadow'), t: String(s.text || 'normal'), text: String(s.text || 'normal'), mode: ['system', 'light', 'dark'].includes(s.mode) ? s.mode : was });
  d.classList.toggle('hc', !!s.hc);
}
