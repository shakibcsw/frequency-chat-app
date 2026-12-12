import http from "http";
import os from "os";
import app from "./app.js";
import { PORT, NODE_ENV } from "./env.js";
import logger from "./logger/winston.logger.js";
import { initSocket } from "./lib/socket.js";

import { createTopics, startMessageConsumer, startPresenceConsumer } from "./lib/kafka.js";

const server = http.createServer(app);

function getNetworkAddress() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]!) {
      if (iface.family === "IPv4" && !iface.internal) {
        return iface.address;
      }
    }
  }
  return null;
}

async function bootstrap() {
  try {
    await createTopics();
    await startMessageConsumer();
    await startPresenceConsumer();
  } catch (error) {
    logger.error("Failed to initialize Kafka:", error);
  }

  initSocket(server);

  server.listen(PORT, () => {
    const networkAddress = getNetworkAddress();
    
    console.log(`\n▲ Frequency Server (Express)`);
    console.log(`- Local:         http://localhost:${PORT}`);
    if (networkAddress) {
      console.log(`- Network:       http://${networkAddress}:${PORT}`);
    }
    console.log(`- Environments: .env [${NODE_ENV}]\n`);
    
    logger.info(`Server initialized successfully on port ${PORT}`);
  });
}

bootstrap();
