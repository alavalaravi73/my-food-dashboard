import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

const isGitHubActions = process.env.GITHUB_ACTIONS === "true";
const [owner, repo] = (process.env.GITHUB_REPOSITORY || "").split("/");
const isUserSite =
  Boolean(owner && repo) &&
  repo.toLowerCase() === `${owner.toLowerCase()}.github.io`;

export default defineConfig({
  output: "static",
  ...(isGitHubActions && owner && repo
    ? {
        site: `https://${owner}.github.io`,
        base: isUserSite ? "/" : `/${repo}`,
      }
    : {}),
  vite: {
    plugins: [tailwindcss()],
  },
});
