import { startLogger } from "./logger";
import { gameManager } from "./store";

startLogger();

setInterval(() => {
  gameManager.addGame(Math.random().toString(), "Alice", "Bob");
}, 5000);

//web socket server
