# inngest-bug

This is a minimal repro showing elysia server failing to handle a PUT request from inngest

## Steps

1. Install dependencies

```bash
bun install
```

2. Run server

```bash
bun run index.ts
```

3. In different terminal, run inngest dev server

```bash
npx inngest-cli@latest dev -u http://localhost:3000/api/inngest
```

4. Access inngest dev client

Visit http://127.0.0.1:8288 in web browser

5. See log for error and unexpected stack trace

```
% bun run index.ts
🚀 Server running at http://localhost:3000/
Request (0 KB) {
  method: "PUT",
  url: "http://localhost:3000/api/inngest",
  headers: Headers {
    "host": "localhost:3000",
    "user-agent": "Go-http-client/1.1",
    "content-length": "43",
    "content-type": "application/json",
    "accept-encoding": "gzip",
    "x-inngest-server-kind": "dev",
  }
}
after response
19 |     )
20 |     .onAfterResponse(
21 |       { as: 'scoped' },
22 |       function loggerLogResponse({ set, log, response, start }) {
23 |         console.log('after response');
24 |         log.info(
             ^
TypeError: undefined is not an object (evaluating 'log.info')
      at loggerLogResponse (/Users/chris/Projects/elysia/inngest-bug/index.ts:24:9)
      at <anonymous> (file:///Users/chris/Projects/elysia/inngest-bug/node_modules/elysia/dist/bun/index.js:30:17)

Bun v1.2.21 (macOS arm64)
```