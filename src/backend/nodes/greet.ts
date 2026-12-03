import type { BackendContext, BackendSdk, Emitter, SignalNodeClass } from '@vspark/plugin-sdk';
import { GREET_KIND, GREETING_FIELD } from '../../shared/ids.js';
import { formatGreeting } from '../../shared/greeting.js';

/**
 * Node classes are created inside a function because the decorators and the
 * `Node` base class come from the injected SDK (vspark keeps port metadata in
 * its own module state — a bundled copy would not be seen by the engine).
 */
export function createGreetNode(sdk: BackendSdk, ctx: () => BackendContext): SignalNodeClass {
  const { Node, SignalNode, eventIn, eventOut, valueIn, valueOut } = sdk.signal;

  @SignalNode({
    label: 'Example: Greet',
    description: 'Builds a greeting on fire, shows it on the Example banner layer and emits "done".',
    tags: ['example'],
    color: '#3a7a5a',
  })
  class ExampleGreet extends Node {
    static readonly kind = GREET_KIND;

    @valueIn('name', 'String') name!: () => string | undefined;
    @eventOut('done', 'Trigger') done!: Emitter<void>;
    @valueOut('text', 'String') text = (): string => this.getState<string>() ?? '';

    @eventIn('fire', 'Trigger')
    onFire(): void {
      const cfg = this.config as { name?: string; _projectId?: string };
      const text = formatGreeting(this.name() ?? cfg.name);
      this.setState(text);
      if (cfg._projectId) ctx().data.publish(cfg._projectId, { [GREETING_FIELD]: text });
      this.done.emit(undefined);
    }
  }

  return ExampleGreet;
}
