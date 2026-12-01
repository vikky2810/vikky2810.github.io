import { getPosts } from './posts';
import { SITE_URL } from './seo';

// Links to anything other than a post need a picture here: 480×300 screenshots in
// public/src/assets/previews/, or an image the site already has.
const PREVIEWS: Record<string, string> = {
  '/': '/src/assets/previews/home.webp',
  '/blog/': '/src/assets/previews/blog.webp',
  '/#ai-explains-repo': '/src/assets/projects/ai-explains-repo.webp',
  '/#online-python-code-editor': '/src/assets/projects/online-python-code-editor.webp',
  // Its cover is an 837 KB GIF; the card preloads its image, so use a still frame
  '/blog/local-large-file-upload-tracker/': '/src/assets/previews/large-file-upload-tracker.webp',
  'https://crowcpp.org/master/': '/src/assets/previews/crow.webp',
  'https://github.com/uNetworking/uWebSockets': '/src/assets/previews/uwebsockets.webp',
  'https://github.com/vikky2810/larger_file_upload': '/src/assets/previews/larger-file-upload.webp',
};

/**
 * Adds data-preview to each link in a post body that has a preview image: the table
 * above first, then the linked post's cover. Returns the images for the card to preload.
 */
export function withLinkPreviews(html: string, slug: string): { html: string; previews: string[] } {
  const base = new URL(`/blog/${slug}/`, SITE_URL);
  const covers = Object.fromEntries(getPosts().map(p => [`/blog/${p.slug}/`, `/src/assets/${p.image.pageFile}`]));
  const previews = new Set<string>();
  const out = html.replace(/<a href="([^"]+)"/g, (tag, href: string) => {
    const url = new URL(href, base);
    const key = url.origin === base.origin ? url.pathname + url.hash : url.href;
    const preview = PREVIEWS[key] ?? covers[key];
    if (!preview) return tag;
    previews.add(preview);
    return `${tag} data-preview="${preview}"`;
  });
  return { html: out, previews: [...previews] };
}
