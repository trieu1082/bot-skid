import express from "express"
import { Client, GatewayIntentBits } from "discord.js"
import multer from "multer"

const app = express()
const upload = multer()

const client = new Client({
 intents: [GatewayIntentBits.Guilds]
})

client.once("ready", () => {
 console.log("Bot ready")
})

client.on("interactionCreate", async interaction => {

 if (!interaction.isChatInputCommand()) return

 if (interaction.commandName === "skid") {

  const file = interaction.options.getAttachment("file")

  if (!file) {
   interaction.reply("No file")
   return
  }

  const res = await fetch(file.url)
  let text = await res.text()

  text = text.replace(/Title\s*=\s*".*?"/g, 'Title = "Your Hub Name"')
  text = text.replace(/SubTitle\s*=\s*".*?"/g, 'SubTitle = "by skid bot"')

  const buffer = Buffer.from(text)

  await interaction.reply({
   content: "Done",
   files: [{
    attachment: buffer,
    name: "edited.lua"
   }]
  })
 }

})

client.login(process.env.TOKEN)

app.get("/", (req,res)=>{
 res.send("bot alive")
})

app.listen(3000)
