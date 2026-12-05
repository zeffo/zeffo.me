import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";
import adapter from "@sveltejs/adapter-cloudflare";
import { mdsvex } from "mdsvex";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";

export default defineConfig({
  plugins: [
    mdsvex({
      extensions: [".svelte.md", ".md", ".svx"],
      templates: 
        { default: "./src/routes/blog/blog_layout.svelte" }
      ,
      heading_ids: true,
      smart_punctuation: true,
    }),
    sveltekit({
      adapter: adapter(),
      preprocess: [vitePreprocess()],
    }),
  ],
});
