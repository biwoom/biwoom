import { watchContent } from "./lib/watch-content.mjs";
import { isNewsContentChange } from "./lib/content-refresh.mjs";
import { prepare } from "./prepare-content.mjs";
import { syncAssets } from "./sync-content-assets.mjs";
import { syncMediaGallery } from "./lib/media-gallery.mjs";
import { syncBlogThumbnails } from "./lib/blog-thumbnails.mjs";
export default function contentDevelopment() {
  return {
    name: "ol-content-development",
    hooks: {
      "astro:server:setup": ({ server }) => {
        const dispose = watchContent(server.watcher, async (changes) => {
          const newsChanges = changes.filter(isNewsContentChange);
          if (changes.length !== newsChanges.length) {
            prepare();
            syncAssets();
            await syncBlogThumbnails();
            if (changes.some(change => !change.relative || change.relative === "media" || change.relative.startsWith("media/"))) {
              await syncMediaGallery();
            }
          }
          if (newsChanges.length) {
            // Static paths for new and removed issues share Astro's dev route cache.
            server.environments.ssr.hot.send("astro:content-changed", {});
          }
          server.ws.send({ type: "full-reload" });
        }, error => server.config.logger.error(error.message), {
          delay: 200,
          includeRegistry: false,
        });
        server.httpServer?.once("close", dispose);
      },
    },
  };
}
