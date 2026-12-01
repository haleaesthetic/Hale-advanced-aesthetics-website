import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const SITE = 'https://haleadvancedaestheticlv.com';

// The external weekly blog tool publishes static HTML into public/blog/ (not
// Astro routes), so @astrojs/sitemap can't see those URLs. Read the tool's
// posts.json at build time and feed the blog URLs in explicitly — the sitemap
// then stays current as new posts are added, with no manual upkeep.
const blogLastmod = new Map();
const blogPages = [];
const norm = (u) => u.replace(/\/?$/, '/'); // ensure a single trailing slash
try {
  const postsPath = fileURLToPath(new URL('./public/blog/posts.json', import.meta.url));
  const { posts = [] } = JSON.parse(fs.readFileSync(postsPath, 'utf-8'));
  if (posts.length) {
    blogPages.push(`${SITE}/blog/`); // the blog listing page
    for (const post of posts) {
      const url = norm(post.url || `${SITE}/blog/${post.slug}/`);
      blogPages.push(url);
      if (post.publishedAt) blogLastmod.set(url, post.publishedAt);
    }
  }
} catch {
  // posts.json absent (e.g. on feature branches) — blog URLs just won't be listed.
}

export default defineConfig({
  site: SITE,
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      customPages: blogPages,
      serialize(item) {
        const lastmod = blogLastmod.get(norm(item.url));
        if (lastmod) item.lastmod = lastmod;
        return item;
      },
    }),
  ],
  vite: {
    server: {
      port: 4321,
      strictPort: true,
    },
  },
});
