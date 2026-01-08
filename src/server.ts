import { ChannelType, Client, GatewayIntentBits, TextChannel } from "discord.js";
import dotenv from "dotenv"
import express from "express"
dotenv.config();
const dc = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent] });
(async () => {
    await dc.login(process.env.BOT_TOKEN);

    const app = express();
    app.use(express.json())
    app.post('/search', async (req, res) => {
        const { keyword, limit } = req.body;
        const guild = dc.guilds.cache.get(process.env.GUILD_ID as string)!;

        const channels = guild.channels.cache.filter(
            (c): c is TextChannel => c.type === ChannelType.GuildText
        );
        const out: any = [];
        for (const ch of channels.values()) {
            let last: string | undefined;
            while (1) {
                const msgs = await ch.messages.fetch({ limit: 100, before: last });
                if (!msgs.size) break;
                msgs.forEach(m => {
                    // console.log(m);
                    if (m.content.toLowerCase().includes(keyword.toLowerCase()) && m.content.length > limit) {
                        const link = `https://discord.com/channels/${guild.id}/${m.channel.id}/${m.id}`
                        out.push({ messageId: m.id, text: m.content, link });
                    }
                });
                last = msgs.last()!.id;
            }
        }
        console.log(out)
        res.json(out)
    })
    app.listen(3000);
})();

