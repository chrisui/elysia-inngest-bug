import { serve } from 'bun';
import { Elysia } from 'elysia';
import index from './client/index.html';

export function logger() {
  return new Elysia({ name: 'logger' })
    .derive({ as: 'scoped' }, function loggerInit(ctx) {
      console.log('derive');
      return {
        log: { info: console.log }
      };
    })
    .onBeforeHandle(
      { as: 'scoped' },
      function loggerLogRequest({ request, path, log }) {
        console.log('before handle');
        log.info('<-', request.method, path);
      },
    )
    .onAfterResponse(
      { as: 'scoped' },
      function loggerLogResponse({ set, log, response, start }) {
        console.log('after response');
        log.info(
          '->',
        );
      },
    )
}

const app = new Elysia()
  .use(logger())
  .get('/health', () => 'ok');

export type AppType = typeof app;

const server = serve({
  // everything falls back for elysia to handle
  fetch: (req) => {
    console.log(req);
    return app.handle(req);
  },
});

// biome-ignore lint/suspicious/noConsole: entry file
console.log(`🚀 Server running at ${server.url}`);
