
import React from "react";

function Page() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-5xl flex-col justify-center px-6 py-16">
      <div className="space-y-6">
        <p className="text-sm text-center font-medium uppercase tracking-widest text-gray-500">
          Science • Computing • Exploration
        </p>

        <div className="flex flex-col gap-10 md:flex-row md:items-start">
          {/* Image */}
          <div className="shrink-0">
            <img
              src="https://fra.cloud.appwrite.io/v1/storage/buckets/6aa6df5000261e8da0c4/files/6aa6f36c002af0626e27/view?project=6a8afe49000862cfbaf7&impersonateuserid=&mode=admin"
              alt="Aditya"
              className="h-64 w-64 rounded-lg object-cover"
            />
          </div>

          {/* Text */}
          <div className="space-y-5">
            <h1 className="text-4xl font-bold tracking-tight text-gray-800 sm:text-5xl">
              Hi! I'm Aditya.
            </h1>

            <p className="max-w-2xl text-lg leading-8 text-gray-600">
              I'm a science student with a deep curiosity about mathematics,
              physics, and computing. I'm fascinated by how mathematical
              ideas help us understand the natural world and how computation
              allows us to explore it.
            </p>

            <p className="max-w-2xl text-lg leading-8 text-gray-600">
              Currently, I'm preparing for JEE, but my journey is about
              more than an examination. I'm enjoying the process of learning
              physics, especially classical mechanics, and discovering
              the mathematical principles that describe the motion and
              behaviour of the world around us.
            </p>

            <p className="max-w-2xl text-lg leading-8 text-gray-600">
              My interests include{" "}
              <span className="font-medium text-gray-900">
                astrophysics, classical mechanics, physical chemistry,
                and building mathematical and computational models
                of physical phenomena.
              </span>
              I enjoy using programming and mathematics to simulate
              systems, explore physical ideas, and see how theoretical
              concepts behave in practice.
            </p>

            <p className="max-w-2xl text-lg leading-8 text-gray-600">
              I believe learning science is not just about collecting
              facts or memorising equations, but about understanding
              the ideas, assumptions, and reasoning behind them.
            </p>

            <p className="max-w-2xl text-lg leading-8 text-gray-600">
              This website is my personal space to document that journey —
              sharing what I learn, the things I build, ideas I explore,
              and questions I haven't found answers to yet.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Page;
