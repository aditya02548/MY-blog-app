"use client";

import service from "@/utils/conf";
import { use, useEffect, useState } from "react";

export default function Page({ params }) {
  const { slug } = use(params);

  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const data = await service.getPost(slug);
        console.log(data);

        setResponse(data);
      } catch (error) {
        console.error("Failed to fetch blog:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [slug]);

  if (loading) {
    return <p>Loading...</p>;
  }


if (!response) {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-6">
      <div className="max-w-lg text-center">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-gray-400">
          404 — Lost in Space
        </p>

        <h1 className="text-6xl font-bold tracking-tight text-gray-900 sm:text-8xl">
          Oops<span className="text-indigo-500">.</span>
        </h1>

        <p className="mt-6 text-xl font-medium text-gray-800">
          This page seems to have disappeared.
        </p>

        <p className="mt-3 leading-7 text-gray-500">
          The blog you're looking for doesn't exist, may have been moved,
          or is exploring somewhere else in the universe.
        </p>

        <a
          href="/blogs"
          className="mt-8 inline-flex items-center rounded-full bg-gray-900 px-7 py-3 text-sm font-medium text-white transition hover:bg-indigo-600"
        >
          Back to the blog →
        </a>
      </div>
    </main>
  );
}


  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <article>
        {/* Title */}
        <h1 className="text-4xl font-bold  text-center leading-tight tracking-tight text-gray-900 sm:text-5xl">
          {response.title}
        </h1>

        {/* Author & Date */}
        <div className="mt-4 flex items-center justify-center gap-3 text-sm text-gray-500">
          <span>By {response.authorName || "site owner"}</span>
          <span>•</span>
          <time dateTime={response.$createdAt}>
            {new Date(response.$createdAt).toLocaleDateString("en-IN", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
        </div>

        {/* Image */}
        <img
          src={response.imageUrl}
          alt={response.title}
          className="mt-8 w-225 h-95 rounded-lg object-cover"
        />

        {/* Description */}
        <div
          className="mt-8 prose prose-lg max-w-none text-gray-700 break-words"
          dangerouslySetInnerHTML={{
            __html: response.description,
          }}
        />
      </article>
    </main>
  );
}
