import { defineConfig } from "cypress";
import * as dotenv from "dotenv";
// Call env variables before declaring
dotenv.config();
export default defineConfig({
  e2e: {
    // Timeouts
    defaultCommandTimeout: 7000,
    pageLoadTimeout: 60000,
    //  Viewport config
    viewportWidth: 1800,
    viewportHeight: 1200,
    // Base url
    baseUrl: process.env.ERP_ORIGIN,
    setupNodeEvents(on, config) {
      config.env = {
        ...process.env,
        ...config.env, // Merge .env values
      };
      return config;
    },
  },
});
