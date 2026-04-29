import { generateSign } from "./sign";
import { sendDiscordWebhook } from "./discord";

const API_URL = "https://zonai.skport.com/web/v1/game/endfield/attendance";

interface SkportToken {
    SK_OAUTH_CRED_KEY: string;
    SK_TOKEN_CACHE_KEY: string;
    id: string;
    server: string;
    language?: string;
    accountName: string;
}

async function performCheckin(profile: SkportToken): Promise<string> {
    const { SK_OAUTH_CRED_KEY, SK_TOKEN_CACHE_KEY, id, server, language = "en", accountName } = profile;
    const path = "/web/v1/game/endfield/attendance";
    const timestamp = String(Math.floor(Date.now() / 1000));

    const headers: Record<string, string> = {
        'Accept': '*/*',
        'Accept-Encoding': 'gzip, deflate, br, zstd',
        'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:147.0) Gecko/20100101 Firefox/147.0',
        'Referer': 'https://game.skport.com/',
        'platform': '3',
        'vName': '1.2.0',
        'Origin': 'https://game.skport.com',
        'Connection': 'keep-alive',
        'Sec-Fetch-Dest': 'empty',
        'Sec-Fetch-Mode': 'cors',
        'Sec-Fetch-Site': 'same-site',
        'cred': SK_OAUTH_CRED_KEY,
        'sk-game-role': `3_${id}_${server}`,
        'sk-language': language,
        'timestamp': timestamp,
        'dId': '',
    };

    headers.sign = generateSign(path, 'POST', headers, '', '', SK_TOKEN_CACHE_KEY);

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers,
        });

        const data = await response.json();
        
        let resultMsg = `**Endfield:** Check-in for \`${accountName}\``;
        if (data.code === 10000) {
            resultMsg += `\n⚠️ Token expired! Please update \`SK_TOKEN_CACHE_KEY\`.`;
        } else {
            const isError = data.message !== "OK";
            if (isError) {
                resultMsg += `\n❌ Failed: ${data.message}`;
            } else {
                resultMsg += `\n✅ Success: ${data.message}`;
            }
        }
        return resultMsg;
    } catch (error) {
        return `**Endfield:** Check-in for \`${accountName}\`\n❌ Network Error: ${error instanceof Error ? error.message : String(error)}`;
    }
}

async function main() {
    console.log(" Starting Arknights Endfield Auto Check-in...");
    
    const tokensEnv = process.env.SKPORT_TOKENS;
    if (!tokensEnv) {
        console.error("Error: SKPORT_TOKENS environment variable is missing.");
        process.exit(1);
    }

    let profiles: SkportToken[] = [];
    try {
        profiles = JSON.parse(tokensEnv);
        if (!Array.isArray(profiles)) throw new Error("Tokens must be a JSON array.");
    } catch (error) {
        console.error("Error parsing SKPORT_TOKENS. Make sure the JSON format is valid.", error);
        process.exit(1);
    }

    const results: string[] = [];

    for (const profile of profiles) {
        console.log(` Processing check-in for account: ${profile.accountName}...`);
        const result = await performCheckin(profile);
        console.log(result);
        results.push(result);
        
        await new Promise(resolve => setTimeout(resolve, 2000));
    }

    const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
    if (webhookUrl) {
        console.log("Sending webhook to Discord...");
        await sendDiscordWebhook(webhookUrl, results);
    } else {
        console.log("Discord webhook URL not configured, skipping notification.");
    }

    console.log("Done!");
}

main().catch(console.error);
