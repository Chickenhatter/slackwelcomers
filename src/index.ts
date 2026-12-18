import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOLT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () =>{
    app.event("member_joined_channel", async ({ event, say }) => {
        try{
            const randpag = Math.floor(Math.random()*50)+1;
            const url = `https://inaturalist.org{randpag}`;
            const response = await fetch(url)



        }   catch (error){
            return 'pigeon'
        }
        if (event.channel === process.env.CHANNEL_ID){
            await say(`The glass breaks as a ${bird} breaks in, welcome <@${event.user}>, we needed more birds`)
        }
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info('Your slack bot is running!');
})();