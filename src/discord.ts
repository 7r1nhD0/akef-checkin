export async function sendDiscordWebhook(webhookUrl: string, results: string[]) {
    if (!webhookUrl) return;

    const content = results.join("\n\n");
    const payload = {
        username: "Endfield Auto-Sign",
        avatar_url: "https://i.ibb.co.com/ZpzBSChw/download-6.jpg",
        content: content || "No results to report."
    };

    try {
        const response = await fetch(webhookUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
        });

        if (!response.ok) {
            console.error(`Discord Webhook failed: ${response.status} ${response.statusText}`);
        }
    } catch (error) {
        console.error("Failed to send webhook to Discord:", error);
    }
}
