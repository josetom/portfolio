import Image from 'next/image';
import Head from 'next/head';
import Link from 'next/link';
import { useMDXComponent } from 'next-contentlayer/hooks';

import { allBlogs } from '.contentlayer/data';
import { Blog } from '.contentlayer/types';
import Container from '@/components/layouts/Container';
import ShareBlogToSocial from '@/components/blog/ShareBlogToSocial';
import MDXComponents from '@/components/blog/MDXComponents';
import SourceCallout from '@/components/blog/SourceCallout';
import Jose from '@/data/Jose';
import { siteUrl } from '@/data/site';
import { absoluteAssetUrl, getCoverImage } from '@/lib/blog';
import { formatPublishedDate } from '@/lib/dates';

export default function BlogPost({ blog }: { blog: Blog }) {
  const MDXContent = useMDXComponent(blog.body.code);
  const blogUrl = `${siteUrl}/blog/${blog.slug}`;
  const coverImage = getCoverImage(blog);
  const coverAlt = blog.coverImageAlt || blog.title;
  const ogImage = absoluteAssetUrl(coverImage || blog.image);

  return (
    <Container>
      <Head>
        <meta name="title" property="og:title" content={blog.title} />
        <meta key="og:url" name="url" property="og:url" content={blogUrl} />
        <meta name="type" property="og:type" content="article" />
        <meta name="image" property="og:image" content={ogImage} />
        <meta name="author" content="Jose Tom" />
        <meta name="publishedDate" property="article:published_time" content={blog.publishedAt.slice(0, 10)} />
        <meta name="description" property="og:description" content={blog.summary} />
        <meta name="locale" property="og:locale" content="en_GB" />
        <title>{blog.title}</title>
      </Head>

      <article>
        <div className="mx-auto max-w-[42rem] px-4 pb-20 pt-8 sm:px-6 sm:pt-12 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-neutral-500 dark:text-neutral-400">
            <Link href="/blog" passHref>
              <a className="hover:text-neutral-800 dark:hover:text-neutral-200">← Writing</a>
            </Link>
            <span aria-hidden="true" className="text-neutral-300 dark:text-neutral-700">
              /
            </span>
            <Link href="/" passHref>
              <a className="hover:text-neutral-800 dark:hover:text-neutral-200">Home</a>
            </Link>
          </div>

          {coverImage ? (
            <figure className="mt-8 overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800">
              <Image
                src={coverImage}
                alt={coverAlt}
                width={1200}
                height={630}
                priority
                className="h-auto w-full"
                sizes="(max-width: 768px) 100vw, 672px"
              />
            </figure>
          ) : null}

          <header className={coverImage ? 'mt-8' : 'mt-10'}>
            <h1>{blog.title}</h1>
            <p className="mt-4 text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
              {blog.summary}
            </p>
            <div className="mt-6 flex flex-col gap-4 border-b border-neutral-200 pb-6 dark:border-neutral-800 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                {Jose.name}
                <span aria-hidden="true"> · </span>
                {formatPublishedDate(blog.publishedAt)}
                <span aria-hidden="true"> · </span>
                {blog.readingTime.text}
              </p>
              <ShareBlogToSocial blog={blog}></ShareBlogToSocial>
            </div>
          </header>

          {blog.sourceUrl ? (
            <div className="mt-8">
              <SourceCallout sourceUrl={blog.sourceUrl} sourceName={blog.sourceName}></SourceCallout>
            </div>
          ) : null}

          <div className="prose prose-neutral mt-10 max-w-none text-[1.0625rem] leading-8 text-neutral-700 dark:prose-invert dark:text-neutral-300">
            <MDXContent components={MDXComponents} />
          </div>

          {blog.sourceUrl ? (
            <div className="mt-12">
              <SourceCallout sourceUrl={blog.sourceUrl} sourceName={blog.sourceName}></SourceCallout>
            </div>
          ) : null}

          <footer className="mt-12 flex flex-col gap-4 border-t border-neutral-200 pt-6 dark:border-neutral-800 sm:flex-row sm:items-center sm:justify-between">
            <Link href="/blog" passHref>
              <a className="text-sm text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200">
                ← All writing
              </a>
            </Link>
            <ShareBlogToSocial blog={blog}></ShareBlogToSocial>
          </footer>
        </div>
      </article>
    </Container>
  );
}

export async function getStaticProps({ params }: { params: any }) {
  const blog = allBlogs.find((blog) => blog.slug === params.slug);
  return { props: { blog }, revalidate: 300 };
}

export async function getStaticPaths() {
  return {
    paths: allBlogs.map((blog) => ({ params: { slug: blog.slug } })),
    fallback: false,
  };
}
