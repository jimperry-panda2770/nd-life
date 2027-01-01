'use strict';
// The accessibility checks that a computer can do, on the main screens: names for buttons, contrast, sizes and order.
const { AxeBuilder } = require('@axe-core/playwright'), { test, expect, SCREENS, show } = require('./site.js');
test.use({ bypassCSP: true }); // only so that the checker can run

for (const [mode, theme, contrast] of [['light', 'meadow', false], ['dark', 'meadow', false], ['light', 'fantastic', false], ['light', 'meadow', true]]) {
  test(`main screens: ${mode}, ${theme}${contrast ? ', high contrast' : ''}`, async ({ page, site }) => {
    await site.open(page); await page.evaluate(([m, t, c]) => { Object.assign(st.set, { mode: m, theme: t, hc: c }); apply(); }, [mode, theme, contrast]); const wrong = [];
    for (const name of SCREENS) { await show(page, name); await page.waitForTimeout(80); const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze(); wrong.push(...violations.map(v => `${name}: ${v.id} ${v.nodes[0].html.slice(0, 120)}`)); }
    expect(wrong).toEqual([]);
  });
}
