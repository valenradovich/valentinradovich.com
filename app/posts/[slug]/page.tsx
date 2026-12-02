import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { JsonLd } from "@/components/json-ld"
import { Layout } from "@/components/layout"
import { MarkdownRenderer } from "@/components/markdown-renderer"
import { getPostData, getSortedPostsData } from "@/lib/posts"
import { person, site, siteUrl } from "@/lib/site"

interface PostPageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getSortedPostsData().map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getPostData(slug)
  if (!post) notFound()

  const description = post.description ?? `${post.title} — a post by ${site.name}.`
  const url = siteUrl(`/posts/${post.slug}`)

  return {
    title: post.title,
    description,
    authors: [{ name: site.name, url: site.url }],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: `${post.title} | ${site.name}`,
      description,
      url,
      siteName: site.name,
      locale: "en_US",
      publishedTime: post.date,
      authors: [site.url],
    },
  }
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params
  const post = getPostData(slug)
  if (!post) notFound()

  const url = siteUrl(`/posts/${post.slug}`)

  return (
    <Layout>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        url,
        mainEntityOfPage: url,
        datePublished: post.date,
        author: person,
        inLanguage: "en",
      }} />
      <header className="mb-6 text-center">
      </header>
      <article className="my-16">
        <h1 className="text-6xl font-normal mb-4 text-center">{post.title}</h1>
        <div className="mb-12 text-base text-center opacity-70">
          By <Link href="/" className="underline hover:no-underline">{site.name}</Link>
          {" · "}
          <time dateTime={post.date}>
            {new Date(post.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
              timeZone: "UTC",
            })}
          </time>
        </div>
        <div className="prose-xl mx-auto text-xl">
          <MarkdownRenderer content={post.content} />
        </div>
        <div className="mt-12 text-center">
          <Link href="/posts" className="text-lg underline hover:no-underline">
            ← Back to posts
          </Link>
        </div>
      </article>
    </Layout>
  )
}
