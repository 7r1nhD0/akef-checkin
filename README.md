# AKEF-Checkin (Arknights Endfield Auto Check-in)

Automated daily check-in script for Arknights Endfield (SKport). Built with TypeScript and runs via GitHub Actions automatically every day.

## Feature
- **Serverless**: Runs automatically every day using GitHub Actions.
- **Multi-Account Support**: Supports checking in multiple accounts at once.
- **Discord Notifications**: Sends a daily summary of the check-in results to your Discord server via Webhook.

## Setup Instructions (GitHub Actions)
The easiest way to use this is to push this repository to your own GitHub account and let GitHub Actions run it for you.

### 1. Get Your Tokens
You need two values from your browser when logged into [SKport](https://game.skport.com/):
- **`SK_OAUTH_CRED_KEY`**: Found in your browser Cookies.
- **`SK_TOKEN_CACHE_KEY`**: Found in your browser's Local Storage.

### 2. Add Secrets to GitHub
1. Go to your repository settings on GitHub.
2. Navigate to **Secrets and variables > Actions**.
3. Create a **New repository secret** named `SKPORT_TOKENS` and paste the following JSON array, replacing the values with your actual data:
   ```json
   [
     {
       "SK_OAUTH_CRED_KEY": "YOUR_CRED_KEY_HERE",
       "SK_TOKEN_CACHE_KEY": "YOUR_CACHE_KEY_HERE",
       "id": "YOUR_GAME_ID_HERE",
       "server": "2", 
       "language": "en",
       "accountName": "Your Nickname"
     }
   ]
   ```
   *(Note: Server `2` is Asia, Server `3` is Americas/Europe. For multiple accounts, just add more objects to the JSON array).*

4. *(Optional)* Create another secret named `DISCORD_WEBHOOK_URL` and paste your Discord channel webhook URL to receive notifications.

### 3. Enable GitHub Actions
Go to the **Actions** tab in your repository and enable the workflows. The script will automatically run every day at 16:00 UTC (Midnight UTC+8). You can also run it manually by clicking "Run workflow".

## Local Testing
If you want to run this locally on your own machine:
1. Ensure you have [Bun](https://bun.sh/) installed.
2. Clone this repository and run `bun install` (optional, for locking versions).
3. Copy `.env.example` to `.env` and fill in your actual tokens.
4. Run the script using:
   ```bash
   bun run start
   ```

## Acknowledgements
Thanks to the community for reverse-engineering the SKport API logic.
