
# DJ-Maria - Replit-ready Facebook Messenger Music Bot (template)

This is a template project for a Facebook Messenger bot that plays music from YouTube.
**You must provide a valid `appstate.json` (Facebook cookies) to log in the account.**

---

## Files in this project
- `index.js` - main bot code
- `package.json` - dependencies and start script
- `appstate.json` - your Facebook cookie file (PLACE YOUR COOKIE HERE)
- `start.sh` - helper script to install and run the bot
- `README.md` - this file

---

## How to use on Replit
1. Create a new Repl -> Node.js.
2. Upload the ZIP contents (or create files manually) and paste your `appstate.json` (the cookie JSON you gave) into `appstate.json`.
3. In Shell, run:
   ```bash
   chmod +x start.sh
   ./start.sh
   ```
4. If Replit lacks ffmpeg binary, you'll need to add an ffmpeg build (or use a Replit pack) or run on another host with ffmpeg installed.

## Important security notes
- **Do not share** `appstate.json` with anyone you don't trust. Anyone with it can access your Facebook session.
- Keep this project private if you include real appstate.

