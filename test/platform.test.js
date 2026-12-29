const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { SLASH_COMMAND, handleCommand, formatOutput, unescapeInput } = require('../src/platform');

test('routes subcommands and replies privately', async () => {
  const replies = [];
  await handleCommand({
    command: { text: 'validate KEY', user_id: 'U1' },
    ack: async () => {},
    respond: async (r) => replies.push(r),
  }, async (name, user, text) => `${name}:${user}:${text}`);
  assert.equal(replies[0].response_type, 'ephemeral');
  assert.equal(replies[0].text, 'validate:U1:KEY');
});

test('formats help and escapes mentions', () => {
  assert.equal(formatOutput('/help - Show'), '/licensechain help - Show');
  assert.equal(formatOutput('<!channel>'), '&lt;!channel&gt;');
  assert.equal(unescapeInput('<mailto:a@b.co|a@b.co>'), 'a@b.co');
});

test('manifest registers the slash command', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'slack-manifest.json'), 'utf8'));
  assert.equal(manifest.features.slash_commands[0].command, SLASH_COMMAND);
});
