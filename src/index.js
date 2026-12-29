const { App } = require('@slack/bolt');
const { createRuntime } = require('./runtime');
const { SLASH_COMMAND, handleCommand, sendToStaff } = require('./platform');

async function main() {
  let app;
  const runtime = await createRuntime(['SLACK_BOT_TOKEN', 'SLACK_APP_TOKEN'], (target, text) => sendToStaff(app.client, target, text));
  app = new App({ token: process.env.SLACK_BOT_TOKEN, appToken: process.env.SLACK_APP_TOKEN, socketMode: true });
  app.command(SLASH_COMMAND, (args) => handleCommand(args, runtime.dispatch));
  app.error(async (error) => console.error(error.message));

  const stop = async () => {
    await app.stop();
    runtime.store.close();
    process.exit(0);
  };
  process.once('SIGINT', stop);
  process.once('SIGTERM', stop);
  await app.start();
  console.log(`Slack bot is online for app ${runtime.app.name}`);
}

main().catch((error) => {
  console.error(`Startup failed: ${error.message}`);
  process.exit(1);
});
