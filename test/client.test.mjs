import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';

test('Web badges read DSH 0.4 session rows and prefer the live header projection', async () => {
  const views = new Map();
  const react = {
    createElement: (type, props) => typeof type === 'function' ? type(props) : props,
    useSyncExternalStore: (_subscribe, snapshot) => snapshot(),
  };
  const ctx = {
    locale: { register() {}, getSnapshot: () => ({ active: 'en' }) },
    effect: fn => fn(),
    slots: {
      inject: (_name, fn) => fn(),
      register: ({ name }, view) => views.set(name, view),
    },
    configForms: { get: () => ({}) },
  };
  const source = await readFile(new URL('../client/client.js', import.meta.url), 'utf8');
  runInNewContext(source, {
    document: { createElement: () => ({ dataset: {} }), head: { appendChild() {} } },
    window: { __ModuleLoader__: { load: module => module.factory(() => react).apply(ctx) } },
  });
  const props = { sessionId: 's', useSessions: select => select({ byId: { s: { projectionValues: values } } }) };
  const values = { agentPreset: 'leader' };
  const row = views.get('sidebar.session.row.trailing');
  const hover = views.get('sidebar.session.row.hover');
  const header = views.get('conversation.session.header.actions');
  assert.equal(row(props)['data-super-leader-mode'], 'preset');
  assert.equal(hover(props)['data-super-leader-mode'], 'preset');
  assert.equal(header(props), null);
  values.superLeaderTools = { mode: 'tools' };
  assert.equal(row(props)['data-super-leader-mode'], 'tools');
  assert.equal(header(props)['data-super-leader-mode'], 'tools');
  assert.equal(header({ ...props, useProjection: () => ({ mode: 'off' }) }), null);
  assert.equal(row({ ...props, sessionId: 'missing' }), null);
});
