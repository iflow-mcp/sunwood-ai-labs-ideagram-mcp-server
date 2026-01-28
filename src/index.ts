#!/usr/bin/env node

import { runServer } from "./server.js";

const apiKey = process.env.IDEOGRAM_API_KEY || "test_api_key_for_local_testing";

runServer(apiKey).catch((error) => {
  console.error("Server error:", error);
  process.exit(1);
});