// shared.mjs — loaded by the vspark backend AND the editor. Keep it pure: no
// Node APIs, no DOM, no network. It declares what the plugin adds to the
// Actions panel and the layer palette.
import type { SharedFactory } from '@vspark/plugin-sdk';
import { GREET_KIND, GREETING_FIELD, PLUGIN_ID } from './ids.js';

const factory: SharedFactory = () => ({
  // Usable as the response of a Hotkey, Chat keyword, Keyword combo,
  // Redemption or Named trigger action.
  responseTypes: {
    [GREET_KIND]: {
      nodeKind: GREET_KIND,
      entryPort: 'fire',
      fields: ['name'],
      label: 'response.greet.label',
      form: [{ path: 'name', control: 'text', label: 'response.greet.name' }],
    },
  },

  // A compound layer: one feed layer that shows the last greeting. The data
  // comes from the backend (`ctx.data.publish`), so the layer needs no graph.
  compositeTypes: [
    {
      type: `${PLUGIN_ID}_banner`,
      rootRtype: 'compose_layer',
      parts: { panel: 'compose_layer' },
      settings: [
        { key: 'color', control: 'color', group: 'look', links: [{ part: 'panel', path: 'config.css', cssVar: '--color' }] },
        { key: 'size', control: 'text', group: 'look', links: [{ part: 'panel', path: 'config.css', cssVar: '--size' }] },
      ],
    },
  ],
  compositePresets: [
    {
      type: `${PLUGIN_ID}_banner`,
      name: 'composite.banner.name',
      description: 'composite.banner.description',
      template: `\${${GREETING_FIELD} ? html\`<div className="banner">\${${GREETING_FIELD}}</div>\` : null}`,
      css: `.banner { --color: #ffffff; --size: 48px; color: var(--color); font: 700 var(--size) system-ui, sans-serif; }`,
      box: { x: 40, y: 40, width: 800, height: 120 },
    },
  ],
});

export default factory;
