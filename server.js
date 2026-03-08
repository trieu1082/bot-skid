import express from "express"
import { Client, GatewayIntentBits, REST, Routes } from "discord.js"
import multer from "multer"

const app = express()
const upload = multer()

const client = new Client({
 intents: [GatewayIntentBits.Guilds]
})

/* ---------------- SLASH COMMAND ---------------- */

const commands = [
{
 name: "skid",
 description: "edit lua file",
 options: [
  {
   name: "file",
   description: "upload lua file",
   type: 11,
   required: true
  }
 ]
}
]

const rest = new REST({ version: "10" }).setToken(process.env.TOKEN)

async function deployCommands() {
 try {

  await rest.put(
   Routes.applicationCommands(process.env.CLIENT_ID),
   { body: commands }
  )

  console.log("Slash command deployed")

 } catch (err) {
  console.log(err)
 }
}

/* ---------------- BOT READY ---------------- */

client.once("ready", async () => {
 console.log("Bot ready")
 await deployCommands()
})

/* ---------------- COMMAND HANDLER ---------------- */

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

/* ---------------- LOGIN ---------------- */

client.login(process.env.TOKEN)

/* ---------------- WEB SERVER (RENDER) ---------------- */

app.get("/", (req,res)=>{
 res.send("bot alive")
})

app.listen(3000)
