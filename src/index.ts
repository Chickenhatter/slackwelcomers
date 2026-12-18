import { App } from "@slack/bolt";
import { config } from "dotenv";
import { VercelReceiver } from "@vercel/slack-bolt";

config();

const receiver = new VercelReceiver();

interface INatResponse {
    results: {
        name: string;
        preferred_common_name?: string;
    }[];
}

const app = new App({
    token: process.env.SLACK_BOLT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
    receiver,
    deferInitialization: true,
});

// (async () =>{
    app.event("member_joined_channel", async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID){
            const bird = await getrandombirb();
            const result = await say(
                `The glass breaks as a ${bird} breaks in. Welcome <@${event.user}>!!! we need more birds.`
            );
            if (result.ts){
                await say({
                    text: '<@U09H84JNENQ>, there is a new birdwatcher to observe',
                    thread_ts: result.ts,
                })
            }
            if (result.ts){
                await say({
                    text: 'What is your favourite birb?',
                    thread_ts: result.ts,
                })
            }
        }
    });
    app.event("member_left_channel", async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID){
            const result = await say(
                `The glass breaks as a ${bird} leaves us to ponder while we watch it fly free. We wish you farewell <@${event.user}>.`
            );
        }
    });

//     await app.start(process.env.PORT || 3000);

//     app.logger.info('Your slack bot is running!');
// })();

async function getrandombirb(): Promise<string> {
    try {
        const randpag = Math.floor(Math.random() * 50) + 1;
        const url = `https://api.inaturalist.org/v1/taxa?taxon_id=3&rank=species&per_page=30&page=${randpag}`;
        const response = await fetch(url);
        const data = (await response.json()) as INatResponse;
        const birds = data.results;
        const randomBird = birds[Math.floor(Math.random() * birds.length)];
        if (!randomBird) {
            return 'pigeon';
        }
        return randomBird.preferred_common_name || randomBird.name;
    } catch (error) {
        return 'pigeon';
    }
}

export default { fetch:receiver.fetch };