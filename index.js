const TelegramBot = require('node-telegram-bot-api')
const {gameOptions, againOptions} = require('./options')
const token = '8291323366:AAHVkV8AQXamY7renUteXVaRmuhYU8ccOac'

const bot = new TelegramBot(token, {polling: true})

const chats = {}

const startGame = async (chatId) => {
  await bot.sendMessage(chatId, "Зараз я загадаю цифру від 0 до 9, а ти маєї її відгадати")
  let randomNumber = Math.floor(Math.random() * 10)
  chats[chatId] = randomNumber
  await bot.sendMessage(chatId, 'Відгадуй', gameOptions)
}

const start = () => {
  bot.setMyCommands([
    {command: '/start', description: 'Greeting'},
    {command: '/info', description: 'Отримати інформацію про користувача'},
    {command: '/game', description: 'Гра - відгадай цифру'}
  ])

  bot.on('message', async (message) => {
    const text = message.text
    const chatId = message.chat.id
    if (text === '/start') {
      await bot.sendSticker(chatId, 'https://cdn2.combot.org/telstick_ace_age/webp/7xf09f9880.webp')
      return bot.sendMessage(chatId, `Привіт, незнайомець! Спробуй свою вдачу!`)
    }
    if (text === '/info') {
      return bot.sendMessage(chatId, `Тебе звати ${message.from.first_name} ${message.from.last_name}. Але друзі тебе називають "Сід"`)
    }

    if (text === '/game') {
      return startGame(chatId)
    }

    return bot.sendMessage(chatId, 'Я твоя не розуміти...')
  })

  bot.on('callback_query', msg => {
    const data = msg.data
    const chatId = msg.message.chat.id


    if (data === '/again') {
      return startGame(chatId)
    }

    if (data == chats[chatId]) {
      return bot.sendMessage(chatId, `Вітаю! Ти відгадав цифру <b>${data}</b>`, {parse_mode: "HTML", ...againOptions})
    } else {
      return bot.sendMessage(chatId, `Ти вибрав цифру <b>${data}</b>.Однак правильна цифра була <b>${chats[chatId]}</b>. Спробуй ще раз!`, {parse_mode: "HTML", ...againOptions})
    }
  })
}

start()