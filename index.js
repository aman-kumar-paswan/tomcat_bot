const TelegramBot = require("node-telegram-bot-api");

function initBot() {
  // const token = "7224438292:AAHVW3XVFVE2-mZyPnpSXKJ7foCkcww_O2Y";
  const token = "7788671722:AAFAtSGvpmGVJu4h-bNmF-DjLot1rtwGoiw"

  const webAppUrl = "https://tomcat-frontend.vercel.app";
  // const webAppUrl = "https://d1af572ea084130911c448ebeb956524.serveo.net"
  const bot = new TelegramBot(token, { polling: true });
  const tagsArray = process.env.TAGS ? process.env.TAGS.split(",") : [];

  bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;

    const username = msg.from.username ? msg.from.username : "Anonymous";
    const isPremiumUser = msg.from.is_premium ? true : false;

    console.log("Username:", username, isPremiumUser);

    const tagsString = tagsArray.join(" ");

    const text =
      `Hello, <b>@${username}🌟</b> Welcome to TopCat Worlds.\n` +
      `Born in the alleys of New York, Soon ruling on $TON Chain 🐱👑`;


    bot.sendMessage(chatId, text, {
      parse_mode: "HTML",
      reply_markup: {
        inline_keyboard: [
          [

            { text: "Play Now", web_app: { url: webAppUrl + `?username=${username}&premium=${isPremiumUser}` } },
          ],
          [
            {
              text: "Subscribe to the Channel",
              url: `https://t.me/${process.env.TELEGRAM}`,
            },

          ],
          [
            {
              text: "How to Earn from the Game",
              url: `https://t.me/${process.env.TELEGRAM}`,
            },
          ]
        ],
      },
    });
  });



}

initBot