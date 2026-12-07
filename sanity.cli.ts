import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "1dowjz3h",
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  },
});
