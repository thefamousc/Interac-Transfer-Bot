// Interac Transfer Bot
const TelegramBot = require('node-telegram-bot-api');
const express = require('express');
require('dotenv').config();

const BOT_TOKEN = process.env.BOT_TOKEN;
if (!BOT_TOKEN) {
  console.error('❌ ERROR: Add BOT_TOKEN in Railway Variables');
  process.exit(1);
}

const bot = new TelegramBot(BOT_TOKEN, { polling: true });
const app = express();

// Landing page
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Interac e‑Transfer</title>
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <style>
        body { font-family: Arial, sans-serif; margin: 0; background: #f5f5f5; }
        .header { background: #c8102e; color: white; padding: 20px; text-align: center; }
        .container { max-width: 400px; margin: 30px auto; background: white; padding: 25px; border-radius: 10px; }
        h2 { margin-top: 0; }
        input { width: 100%; padding: 12px; margin: 10px 0; border: 1px solid #ddd; border-radius: 6px; }
        button { width: 100%; padding: 14px; background: #c8102e; color: white; border: none; border-radius: 6px; font-size: 16px; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>Interac e‑Transfer</h1>
      </div>
      <div class="container">
        <h2>Sign In for $250 Deposit</h2>
        <input placeholder="Email" type="email">
        <input placeholder="Password" type="password">
        <button onclick="window.location.href='https://interac.ca'">Sign In</button>
      </div>
    </body>
    </html>
  `);
});

// Bot command
bot.onText(/\/start/, (msg) => {
  const name = msg.from.first_name || 'Customer';
  const domain = process.env.RAILWAY_STATIC_URL || 'interac.ca';
  
  bot.sendMessage(msg.chat.id, 
    \`💰 *\${name}, $250 waiting!*\\n\\nTap below:\\nhttps://\${domain}\`,
    {
      parse_mode: 'Markdown',
      reply_markup: {
        inline_keyboard: [[
          { text: '👇 DEPOSIT NOW', url: {text: 'GET MONEY', url: 'https://interac-bot-production.up.railway.app
        ]]
      }
    }
  );
  
  console.log(\`✅ User: \${name}\`);
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(\`✅ Bot running on port \${PORT}\`);
  console.log(\`🌐 Page: https://\${process.env.RAILWAY_STATIC_URL}\`);
});
