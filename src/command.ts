import { REST, Routes } from 'discord.js';
import dotenv from "dotenv";
dotenv.config();

const commands = [
    {
        name: "findmessage",
        description: "Search all the messages including a keyword",
        options: [
            {
                name: "keyword",
                description: "Enter keyword",
                type: 3,
                required: true
            },
            {
                name: "limit",
                description: "Enter limit",
                type: 3,
                required: true
            }
        ]
    },
    {
        name: "ping",
        description: "Replies with Pong!"
    }
];

const rest = new REST({ version: "10" }).setToken(process.env.BOT_TOKEN as string);

(async () => {
    try {
        console.log("Started refreshing application (/) commands.");
        await rest.put(
            Routes.applicationCommands(process.env.CLIENT_ID as string),
            { body: commands }
        );
        console.log("Successfully reloaded application (/) commands.");
    } catch (e) {
        console.error(e);
    }
})();
