const login = require("fca-unofficial");
const ytdl = require("ytdl-core");
const ffmpeg = require("fluent-ffmpeg");
const fs = require("fs");

const appState = require("./appstate.json"); // appstate (cookies) - provided by you

login({ appState }, (err, api) => {
    if (err) return console.error("Login error:", err);

    api.setOptions({
        listenEvents: true,
        selfListen: false
    });

    console.log("✅ DJ-Maria đã sẵn sàng!");

    api.listenMqtt(async (err, event) => {
        if (err) return console.error(err);
        // Only respond to group messages
        if (event.type !== "message" || !event.isGroup) return;

        const message = (event.body || "").trim();
        if (!message.startsWith("!")) return;

        const [cmd, ...args] = message.slice(1).split(" ");

        if (cmd.toLowerCase() === "play") {
            const query = args.join(" ");
            if (!query) return api.sendMessage("🎵 Nhập tên bài hát hoặc link YouTube: !play [bài hát]", event.threadID);

            api.sendMessage(`🎶 Đang tìm nhạc: ${query}`, event.threadID);

            try {
                // Support direct link or search
                let url = query;
                if (!/^https?:\\/\\//i.test(query)) {
                    // do a simple YouTube search using ytdl-core's getInfo with "ytsearch:"
                    const infoSearch = await ytdl.getInfo(`https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`)
                    // fallback: assume query is full youtube url if getInfo fails
                }
                const info = await ytdl.getInfo(url.startsWith("http") ? url : query);
                const title = info.videoDetails && info.videoDetails.title ? info.videoDetails.title : "Unknown title";
                const stream = ytdl(url.startsWith("http") ? url : info.videoDetails.video_url, { filter: "audioonly", quality: "highestaudio" });

                const filePath = `music_${Date.now()}.mp3`;

                ffmpeg(stream)
                    .audioCodec("libmp3lame")
                    .format("mp3")
                    .on("error", (err) => {
                        console.error("FFmpeg error:", err);
                        api.sendMessage("❌ Lỗi chuyển đổi âm thanh.", event.threadID);
                    })
                    .on("end", () => {
                        // Send as attachment (note: some Facebook clients auto-play certain audio types)
                        api.sendMessage({
                            body: `🎧 Đang phát: ${title}`,
                            attachment: fs.createReadStream(filePath)
                        }, event.threadID, () => {
                            try { fs.unlinkSync(filePath); } catch(e){}
                        });
                    })
                    .save(filePath);

            } catch (e) {
                console.error("Play error:", e);
                api.sendMessage("❌ Không tìm được nhạc hoặc có lỗi khi xử lý!", event.threadID);
            }
        }
    });
});
