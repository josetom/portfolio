import { Blog } from '.contentlayer/types';

export type Profile = {
  name: string;
  designation: string | JSX.Element;
  description: string;
  image: string;
  social: Social[];
  website: string;
};

export type Social = {
  type: string;
  url: string;
  icon: JSX.Element;
};

export type Route = {
  name: string;
  link: string;
  title: string;
};

export type BlogMeta = Pick<
  Blog,
  | 'title'
  | 'publishedAt'
  | 'summary'
  | 'tags'
  | 'image'
  | 'coverImage'
  | 'coverImageAlt'
  | 'sourceUrl'
  | 'sourceName'
  | 'readingTime'
  | 'wordCount'
  | 'slug'
>;
