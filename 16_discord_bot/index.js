require('dotenv').config() 
const { Client, Events, GatewayIntentBits } = require("discord.js");

const client = new Client({ 
    intents: [
    GatewayIntentBits.Guilds, 
    GatewayIntentBits.GuildMessages, 
    GatewayIntentBits.MessageContent] 
});

client.on('messageCreate', (message) => {
    // console.log(message.content);

    if(message.author.bot) return;

    if(message.content.startsWith("create")) {
        const url = message.content.split('create')[1];
        
        return message.reply({
            content: "Generating url",
        });
    }

    // message.reply("Hello from bot!");
});

client.on("interactionCreate", (interaction) => {
    console.log(interaction);
})

const token = process.env.token;

client.login(token);