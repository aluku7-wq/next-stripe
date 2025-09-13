"use strict";
var __importDefault =
  (this && this.__importDefault) ||
  function (mod) {
    return mod && mod.__esModule ? mod : { default: mod };
  };
Object.defineProperty(exports, "__esModule", { value: true });
const ngrok_1 = __importDefault(require("ngrok"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const port = process.env.PORT || "3000";
const startNgrok = async () => {
  try {
    const url = await ngrok_1.default.connect({
      addr: port,
      authtoken: process.env.NGROK_AUTH_TOKEN,
      hostname: "jagger-photoflight-lower.ngrok-free.app", // your custom subdomain
    });
    console.log(`🌐 Ngrok tunnel established at : ${url}`);
    console.log(`🔗 Forwarding : ${url} -> http://localhost:${port}`);
  } catch (error) {
    console.error("❌ Error starting ngrok tunnel:", error);
  }
};
// Graceful shutdown
process.on("SIGINT", async () => {
  console.log("\n🛑 Shutting down ngrok...");
  await ngrok_1.default.kill();
  process.exit(0);
});
startNgrok();
