
"use client";

import React, { useState, useEffect } from "react";
import service from "../../utils/conf";
import authService from "@/utils/auth";
import BlogBox from "../BlogBox";
import { useRouter } from "next/navigation";

function Blogs() {
  const [blogs, setBlogs] = useState([]);
  const [admin, setAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  // Fetch blogs
  useEffect(() => {
    let cancelled = false;

    async function fetchBlogs() {
      try {
        const response = await service.getPosts();

        const sortedBlogs = [...(response?.documents ?? [])].sort(
          (a, b) =>
            new Date(b.$createdAt).getTime() -
            new Date(a.$createdAt).getTime()
        );

        if (!cancelled) {
          setBlogs(sortedBlogs);
        }
      } catch (error) {
        console.error("Error fetching blogs:", error);
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchBlogs();

    return () => {
      cancelled = true;
    };
  }, []);

  // Verify current user
  useEffect(() => {
    let cancelled = false;

    async function verifyUser() {
      try {
        const user = await authService.getCurrentUser();

        if (!cancelled) {
          setAdmin(Boolean(user?.isAdmin));
        }
      } catch (error) {
        if (!cancelled) {
          setAdmin(false);
        }
      }
    }

    verifyUser();

    return () => {
      cancelled = true;
    };
  }, []);

  // Open blog
  const handleClick = (blogId) => {
    router.push(`/blog/${blogId}`);
  };

  // Delete blog
  const handleDelete = async (id) => {
    try {
      const blog = await service.getPost(id);

      if (!blog) {
        alert("Blog not found.");
        return;
      }

      const imageID = await service.getAppwriteFileId(blog.imageUrl);

      if (imageID) {
        await service.deleteFile(imageID);
      }

      const deleted = await service.deletePost(id);

      if (deleted) {
        setBlogs((prevBlogs) =>
          prevBlogs.filter((item) => item.$id !== id)
        );

        alert("Blog deleted successfully.");
      } else {
        alert("Could not delete the blog.");
      }
    } catch (error) {
      console.error("Error deleting blog:", error);
      alert("An error occurred while deleting the blog.");
    }
  };

  // Edit blog
  const handleEdit = (id) => {
    router.push(`/edit/${id}`);
  };

  // Loading state
  if (loading) {
    return (
      <main className="flex min-h-[65vh] items-center justify-center px-6">
        <div className="text-center">
          <div className="mx-auto mb-6 h-10 w-10 animate-spin rounded-full border-2 border-gray-200 border-t-gray-900" />

          <p className="text-sm font-medium uppercase tracking-[0.25em] text-gray-400">
            Exploring
          </p>

          <h2 className="mt-3 text-xl font-semibold tracking-tight text-gray-800">
            Gathering thoughts and discoveries...
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Preparing something interesting for you.
          </p>
        </div>
      </main>
    );
  }

  // Empty state
  if (blogs.length === 0) {
    return (
      <main className="flex min-h-[65vh] items-center justify-center px-6">
        <div className="max-w-md text-center">
          <div className="mb-6 text-5xl text-gray-300">✦</div>

          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gray-400">
            Nothing here yet
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900">
            A quiet corner of the universe.
          </h2>

          <p className="mt-4 text-base leading-7 text-gray-500">
            No articles have been published here yet. New ideas,
            discoveries, and explorations will find their way here soon.
          </p>

          <a
            href="/"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-gray-300 px-6 py-3 text-sm font-medium text-gray-800 transition duration-300 hover:border-gray-900 hover:bg-gray-900 hover:text-white"
          >
            Back to home <span>→</span>
          </a>
        </div>
      </main>
    );
  }

  // Blog grid
  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gray-400">
          Thoughts • Ideas • Discoveries
        </p>

        <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          Explore the blog.
        </h1>

        <p className="mt-3 max-w-2xl text-base leading-7 text-gray-500">
          A collection of things I've learned, built, questioned,
          and explored along the way.
        </p>
      </div>

      <section className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {blogs.map((blog) => (
          <BlogBox
            key={blog.$id}
            id={blog.$id}
            imageurl={blog.imageUrl}
            title={blog.title}
            onClick={() => handleClick(blog.$id)}
            handleDelete={handleDelete}
            handleEdit={handleEdit}
            editoptions={admin}
          />
        ))}
      </section>
    </main>
  );
}

export default Blogs;
