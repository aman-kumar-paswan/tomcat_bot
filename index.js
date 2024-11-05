const TelegramBot = require("node-telegram-bot-api");

// const token = "7224438292:AAHVW3XVFVE2-mZyPnpSXKJ7foCkcww_O2Y";
const token = "7947457733:AAGAUS2epIAQuKLDUDdks48I0CkhfhYNSDA";

const webAppUrl = "https://tomcat-frontend.vercel.app";
// const webAppUrl = "https://d1af572ea084130911c448ebeb956524.serveo.net";
const bot = new TelegramBot(token, { polling: true });
const tagsArray = process.env.TAGS ? process.env.TAGS.split(",") : [];

bot.onText(/\/start/, (msg) => {
  console.log('Running');
  const chatId = msg.chat.id;

  const username = msg.from.username ? msg.from.username : "Anonymous";
  const isPremiumUser = msg.from.is_premium ? true : false;
  console.log("Username:", username, isPremiumUser);

  const tagsString = tagsArray.join(" ");

  const text =
    `👋 Welcome to $TOPCAT ! 😺

      😼 You can earn #PAWS points by: 
      
      1️⃣ Completing tasks 
      
      2️⃣ Inviting friends 
      
      3️⃣ Play the games 
      
      ✈️  Future airdrops will be distributed based on your #PAWS points – the higher your score, the bigger your share! 
      
      ✈️ Get started now to climb the leaderboard and boost your share in the upcoming AIRDROP!👇`;

  // Send the image first
  bot.sendPhoto(chatId, 'https://ibb.co/71k9xWk', { // Replace with your image URL or path
    caption: text,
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
    }
  });
});
