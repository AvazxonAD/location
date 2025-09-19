const BUTTONS = ["Yordam", "Location yuborish", "Eng yaxshi locationni yuborish"];
const File = require("./fs");
const TelegramBot = require("node-telegram-bot-api");
const express = require("express");
const bodyParser = require("body-parser");

const TOKEN = "8341982766:AAGbxo8_aDFR4EwYmPYTqhdAIrakidu-PjE";
const bot = new TelegramBot(TOKEN, { polling: true });

const app = express();
app.use(bodyParser.json());

bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;

  bot.sendMessage(chatId, "Assalomu alaykum! Menu:", {
    reply_markup: {
      keyboard: [[{ text: "Yordam" }], [{ text: "Location yuborish", request_location: true }], [{ text: "Eng yaxshi locationni yuborish" }]],
      resize_keyboard: true,
      one_time_keyboard: false,
    },
  });
});

bot.on("message", (msg) => {
  console.log("1");

  const data = File.getLocations();
  console.log(data);

  console.log("2");

  const chatId = msg.chat.id;

  if (msg.location) {
    const { latitude, longitude } = msg.location;
    const res = `Location qabul qilindi : ${latitude} ${longitude}`;

    console.log(res);
    bot.sendMessage(chatId, res);
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server ${PORT} portda ishlayapti`));
