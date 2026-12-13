import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Visual } from "../../../components/project-grid";
import { articles } from "../../../content/articles";
import { projects } from "../../../content/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  // The reserved path lets the empty journal export its 404 without a public seed article.
  return articles.length ? articles.map(({ slug }) => ({ slug })) : [{ slug: "_empty" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  return article ? { title: article.title, description: article.intro } : {};
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();
  const related = projects.filter((project) => article.relatedWork?.includes(project.slug));

  return (
    <article className="wrap inner-page detail-page">
      <header className="page-intro">
        <a href="/work/" className="text-link">Selected Work</a>
        <p className="eyebrow">{article.category} · <time dateTime={article.date}>{article.date}</time></p>
        <h1>{article.title}<span>.</span></h1>
        <p>{article.intro}</p>
      </header>
      {article.cover && <div className="detail-visual"><Visual media={article.cover} eager /></div>}
      <div className="article-copy">
        {article.body.map(({ heading, paragraphs }, index) => (
          <section key={heading ?? index}>
            {heading && <h2>{heading}</h2>}
            {paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
          </section>
        ))}
        {related.length > 0 && (
          <section><h2>Related work</h2><ul>{related.map((project) => <li key={project.slug}><a href={`/work/${project.slug}/`}>{project.title}</a></li>)}</ul></section>
        )}
      </div>
    </article>
  );
}
