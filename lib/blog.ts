import { siteUrl } from '@/data/site';

type CoverFields = {
  coverImage?: string;
  image?: string;
};

/** Absolute URL for Open Graph tags. Local `/images/...` paths are resolved against the site origin. */
export function absoluteAssetUrl(path: string) {
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  return `${siteUrl}${path.startsWith('/') ? path : `/${path}`}`;
}

/**
 * Feature image shown on a post page.
 * Prefers optional `coverImage`, then a local `image` path. Remote OG-only URLs are ignored.
 */
export function getCoverImage(blog: CoverFields) {
  if (blog.coverImage) return blog.coverImage;
  if (blog.image?.startsWith('/')) return blog.image;
  return undefined;
}
