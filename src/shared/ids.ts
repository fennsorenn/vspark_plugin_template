/** Every node kind, trigger / step type, preset, composite type and data field is prefixed
 *  with the plugin id so plugins cannot collide with vspark or each other. */
export const PLUGIN_ID = 'example';
export const GREET_KIND = `${PLUGIN_ID}_greet`;
/** Global data field the banner layer reads (must be a JS identifier). */
export const GREETING_FIELD = `${PLUGIN_ID}Greeting`;
