// backend.mjs — runs inside the vspark server. The default export is a factory
// that receives the host SDK; `activate` receives the plugin context.
import type { BackendContext, BackendFactory } from '@vspark/plugin-sdk';
import { createGreetNode } from './nodes/greet.js';

const factory: BackendFactory = (sdk) => {
  // Nodes are constructed by the engine without arguments, so they reach the
  // context through this closure.
  let ctx: BackendContext | undefined;
  const getCtx = () => {
    if (!ctx) throw new Error('example plugin used before activate()');
    return ctx;
  };

  const GreetNode = createGreetNode(sdk, getCtx);

  return {
    activate(c) {
      ctx = c;
      c.nodes.register(GreetNode);
      c.log.info('example plugin active');
      c.onDispose(() => {
        ctx = undefined;
      });
    },
  };
};

export default factory;
