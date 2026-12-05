// shared.mjs — loaded by the vspark backend AND the editor. Keep it pure: no
// Node APIs, no DOM, no network. It declares what the plugin adds to the
// Actions drawer and the layer palette (plugin API 2).
import type { SharedFactory } from '@vspark/plugin-sdk';
import { GREET_KIND, GREETING_FIELD, PLUGIN_ID } from './ids.js';

const factory: SharedFactory = (sdk) => ({
  // A step: what an action does. It runs after any trigger (a hotkey, a chat
  // command, a channel point reward, …). `sinkStep` fires one node; each of
  // its `inputs` feeds the node's port of the same name. The user writes an
  // input as a template over what the trigger provides — `${user}` (the
  // viewer), `${message}` (the chat text), or plain text. Plain settings go
  // in `fields` + `form` instead. Label: `steps.<type>.label`.
  stepTypes: [
    sdk.actions.sinkStep(GREET_KIND, {
      nodeKind: GREET_KIND,
      icon: '👋',
      inputs: [{ name: 'name', type: 'text', label: 'input.name', default: '${user}' }],
    }),
  ],

  // A ready-made action (trigger + steps) for the drawer's Actions tab.
  // Triggers may be vspark's (hotkey, chat_command, redemption, …) or the
  // plugin's own `triggerTypes`. Label: `presets.<id>.label`.
  actionPresets: [
    {
      id: `${PLUGIN_ID}_hotkey_greet`,
      label: `presets.${PLUGIN_ID}_hotkey_greet.label`,
      icon: '👋',
      trigger: { type: 'hotkey' },
      // A hotkey has no viewer: the preset greets a fixed name.
      steps: [{ type: GREET_KIND, inputs: { name: 'everyone' } }],
    },
  ],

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
