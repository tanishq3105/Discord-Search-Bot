import { ChannelType, Client, GatewayIntentBits, messageLink } from "discord.js";
import dotenv from "dotenv"
dotenv.config()
const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent] });


client.on("messageCreate", (message) => {
    if (message.author.bot) return;
    message.reply({
        content: "HI"
    })
});
client.on("interactionCreate", async (interaction) => {
    if (!interaction.isChatInputCommand()) return;
    const keyword = interaction.options.getString("keyword");
    const limit = interaction.options.getString("limit");
    await interaction.deferReply()
    const msgs = await fetch('http://localhost:3000/search', {
        method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keyword: keyword, limit: limit })
    });
    const response = await msgs.json();
    const text = response
        .map((m: any) => `ID: ${m.messageId}\nMessage: ${m.text}\nLink: ${m.link}`)
        .join("\n\n")

    await interaction.editReply({ content: ` Search result for ${keyword}, word limit: ${limit}\n\n${text} ` })

})


client.login(process.env.BOT_TOKEN);
