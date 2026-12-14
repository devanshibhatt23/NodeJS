require('dotenv').config()
const { REST, Routes } = require("discord.js");

const commands = [
    {
        name: "create",
        description: "Create a new short URL",
    }
];

const token = process.env.token;
const CLIENT_ID = process.env.CLIENT_ID;
const rest = new REST({ version: '10' }).setToken(token);

(async () => {
    try {
        console.log('Started refreshing application (/) commands.');
    
        await rest.put(Routes.applicationCommands(CLIENT_ID), { body: commands });
    
        console.log('Successfully reloaded application (/) commands.');
    } catch (error) {
        console.error(error);
    }
})();