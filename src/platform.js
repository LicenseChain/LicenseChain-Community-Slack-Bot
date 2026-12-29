const { byName } = require('./commands');
const { chunk } = require('./runtime');

const SLASH_COMMAND = '/licensechain';

const escape = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function unescapeInput(text) {
  return String(text || '')
    .replace(/<mailto:([^|>]+)(?:\|[^>]*)?>/g, '$1')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
}

function formatOutput(text) {
  return escape(text).replace(/(^|\s)\/([a-z]+)/gm, (all, lead, name) => (byName.has(name) ? `${lead}${SLASH_COMMAND} ${name}` : all));
}

async function handleCommand({ command, ack, respond }, dispatch) {
  await ack();
  const [name = 'help', ...rest] = unescapeInput(command.text).trim().split(/\s+/).filter(Boolean);
  const output = await dispatch(name.toLowerCase(), command.user_id, rest.join(' '));
  for (const part of chunk(formatOutput(output), 3500)) {
    await respond({ response_type: 'ephemeral', text: part, unfurl_links: false });
  }
}

async function sendToStaff(client, target, text) {
  await client.chat.postMessage({ channel: target, text: escape(text).slice(0, 3500) });
}

module.exports = { SLASH_COMMAND, handleCommand, sendToStaff, formatOutput, unescapeInput };
