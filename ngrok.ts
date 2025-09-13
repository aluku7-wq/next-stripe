import ngrok from "ngrok";
import dotenv from "dotenv";

dotenv.config();
const port = process.env.PORT || "3000";

const startNgrok = async () => {
  try {
    const url = await ngrok.connect({
      addr: port,
      authtoken: process.env.NGROK_AUTH_TOKEN,
      hostname: "loving-extremely-python.ngrok-free.app",
    });

    console.log(`🌐 Ngrok tunnel established at : ${url}`);
    console.log(`🔗 Forwarding : ${url} -> http://localhost:${port}`);
  } catch (error) {
    console.error("❌ Error starting ngrok tunnel:", error);
  }
};

// graceful shutdown

process.on("SIGINT", async () => {
  console.log("\n🛑 Shutting down ngrok...");
  await ngrok.kill();
  process.exit();
});

startNgrok();
