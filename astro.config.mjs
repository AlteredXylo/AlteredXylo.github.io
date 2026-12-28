import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// When you're ready to deploy to GitHub Pages:
// 1. If deploying to https://<username>.github.io:
//    set `site: 'https://<username>.github.io'` and leave `base` unset.
// 2. If deploying to a project repo https://<username>.github.io/<repo-name>:
//    set `site: 'https://<username>.github.io'` and `base: '/<repo-name>'`.
export default defineConfig({
  site: 'https://AlteredXylo.github.io',
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
});
