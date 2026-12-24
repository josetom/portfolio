import Head from 'next/head';
import Link from 'next/link';
import { parseISO } from 'date-fns';
import { allBlogs } from '.contentlayer/data';

import Container from '@/components/layouts/Container';
import BlogPostListItem from '@/components/blog/BlogPostListItem';
import { siteUrl } from '@/data/site';

export default function BlogsPage() {
  const sortedBlogs = allBlogs.sort(
    (a, b) => parseISO(b.publishedAt).getTime() - parseISO(a.publishedAt).getTime(),
  );

  return (
    <Container>
      <Head>
        <meta key="og:url" name="url" property="og:url" content={`${siteUrl}/blog`} />
      </Head>
      <div className="mx-auto max-w-[42rem] px-4 pb-20 pt-10 sm:px-6 sm:pt-14 lg:px-8">
        <div className="mb-8 sm:mb-10">
          <Link href="/" passHref>
            <a className="text-sm text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200">
              ← Home
            </a>
          </Link>
          <h1 className="mt-6">Writing</h1>
          <p className="mt-3 max-w-[40rem] text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
            Writing on billing architecture, usage-based pricing, and engineering leadership.
          </p>
        </div>

        <div className="group/list">
          {sortedBlogs.map((blog) => (
            <BlogPostListItem key={blog.slug} blog={blog}></BlogPostListItem>
          ))}
        </div>
      </div>
    </Container>
  );
}
