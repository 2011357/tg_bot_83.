import TelegramBot from "node-telegram-bot-api";
const TOKEN = "8155540957:AAErcTTbu1RkOXGIM02XmuoYD20ypfs8mn4";
const bot = new TelegramBot(TOKEN, { polling: true });

bot.on("message", function (msg) {
    const chatId = msg.chat.id;
    const text = msg.text;
    const firstname = msg.chat.first_name;

    bot.sendMessage(chatId, `Xush kelibsiz, ${firstname}`,{
        reply_markup: {
            keyboard: [
                [{ text: "Boshlash" }],
                [{ text: "Menu" }, { text: "Sozlamalar" }],
            ],
            resize_keyboard: true
        },
    });
});