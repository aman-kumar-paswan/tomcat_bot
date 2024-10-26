// const TelegramBot = require("node-telegram-bot-api");


//   // const token = "7224438292:AAHVW3XVFVE2-mZyPnpSXKJ7foCkcww_O2Y";
//   const token = "7788671722:AAFAtSGvpmGVJu4h-bNmF-DjLot1rtwGoiw"

//   const webAppUrl = "https://tomcat-frontend.vercel.app";
//   // const webAppUrl = "https://d1af572ea084130911c448ebeb956524.serveo.net"
//   const bot = new TelegramBot(token, { polling: true });
//   const tagsArray = process.env.TAGS ? process.env.TAGS.split(",") : [];

//   bot.onText(/\/start/, (msg) => {
//     console.log('runnign')
//     const chatId = msg.chat.id;

//     const username = msg.from.username ? msg.from.username : "Anonymous";
//     // const isPremiumUser = msg.from.is_premium ? true : false;

//     console.log("Username:", username);

//     const tagsString = tagsArray.join(" ");

//     const text =
//       `Hello, <b>@${username}🌟</b> Welcome to TopCat Worlds.\n` +
//       `Born in the alleys of New York, Soon ruling on $TON Chain 🐱👑`;


//     bot.sendMessage(chatId, text, {
//       parse_mode: "HTML",
//       reply_markup: {
//         inline_keyboard: [
//           [

//             { text: "Play Now", web_app: { url: webAppUrl + `?username=${username}&premium=true` } },
//           ],
//           [
//             {
//               text: "Subscribe to the Channel",
//               url: `https://t.me/${process.env.TELEGRAM}`,
//             },

//           ],
//           [
//             {
//               text: "How to Earn from the Game",
//               url: `https://t.me/${process.env.TELEGRAM}`,
//             },
//           ]
//         ],
//       },
//     });
//   });


const { Telegraf, Markup } = require("telegraf");
const express = require("express");

const TOKEN = "7851933506:AAF-5SJEZsQI1r7h6IJNEEuLdX7Jh2n_Sr0";
const bot = new Telegraf(TOKEN);
const app = express();
app.use(express.json());

const web_link = "https://tomcat-frontend.vercel.app";
const community_link = "https://tomcat-frontend.vercel.app";

bot.start((ctx) => {
  console.log("starting");
  const startPayload = ctx.startPayload;
  const urlSent = `${web_link}?ref=${startPayload}`;
  const user = ctx.message.from;
  const userName = user.username ? `@${user.username}` : user.first_name;

  ctx.replyWithMarkdown(
    `*Hey, ${userName}! Welcome to TrumpShooter!*

🎉 *Join the Revolution with TrumpShooter!* 🎉

🌟 *Mine TrumpShooter tokens effortlessly and earn exclusive rewards!* 🌟

💰 *Start Tapping Now* 💰  
Be among the top players and collect TrumpShooter tokens daily!

👫 *Bring Your Squad* 👬  
Invite friends, family, and co-workers!  
More squad power = More TrumpShooter tokens!

📈 *Tap to Earn* 📈  
Tap on the targets, earn tokens, and climb the leaderboard!

🔗 *Refer and Earn More* 🔗  
Refer your friends and family to join the fun and increase your earnings!

🚀 *Get Started* 🚀  
Tap the button below and join the TrumpShooter community now!`,
    {
      reply_markup: {
        inline_keyboard: [
          [{ text: "👋 Start now!", web_app: { url: urlSent + `?username=${username}&premium=true` } }],
          [{ text: "Join our Community", url: community_link }],
        ],
      },
    }
  );
});

bot.launch();

app.listen(3005, () => {
  console.log("server is me and now running");
});
