
export default function page() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-5xl flex-col justify-center px-6 py-16">
      <div className="space-y-10">
        {/* Intro */}
        <p className="text-center text-sm font-medium uppercase tracking-widest text-gray-500">
          Science • Computing • Exploration
        </p>

        <div className="flex flex-col gap-10 md:flex-row md:items-start">
          {/* Image */}
          <div className="shrink-0">
            <img
              src="https://cloud.appwrite.io/v1/storage/buckets/6b1c3b6e0021474fd15a/files/6b1c4a00003b7da5c52f/view?project=6b1c2ae40014679dfedb"
              alt="Aditya"
              className="h-64 w-64 rounded-lg object-cover"
            />
          </div>

          {/* About */}
          <div className="space-y-5">
            <h1 className="text-4xl font-bold tracking-tight text-gray-800 sm:text-5xl">
              Hi! I'm Aditya.
            </h1>

            <p className="max-w-2xl text-lg leading-8 text-gray-600">
              I'm a science student fascinated by mathematics, physics,
              and computing. I'm curious about how the universe works
              and how mathematical ideas help us understand it.
            </p>

            <p className="max-w-2xl text-lg leading-8 text-gray-600">
              Currently, I'm preparing for JEE, but there's much more
              to this journey than an examination. I'm particularly
              enjoying classical mechanics and exploring the mathematics
              behind physical phenomena.
            </p>

            <p className="max-w-2xl text-lg leading-8 text-gray-600">
              My interests include{" "}
              <span className="font-medium text-gray-900">
                astrophysics, classical mechanics, physical chemistry,
                and computational physics.
              </span>{" "}
              I also enjoy programming and building mathematical and
              computational models to simulate physical systems and
              explore how things behave in the real world.
            </p>

            <p className="max-w-2xl text-lg leading-8 text-gray-600">
              I'm not interested in simply memorising equations.
              I want to understand where they come from, why they work,
              and what they reveal about the world around us.
            </p>
          </div>
        </div>

        {/* Blog Introduction */}
        <section className="border-t border-gray-200 pt-10">
          <div className="max-w-6xl">
            <h2 className="text-3xl text-center font-semibold tracking-tight text-gray-800">
              What I learn, dream, see, and think.
            </h2>

            <p className="mt-5 text-lg leading-8 text-gray-600">
              This blog is my little corner of the internet where I
              document my curiosity, ideas, and explorations.
            </p>

            <p className="mt-4 text-lg leading-8 text-gray-600">
              Sometimes I'll write about something I've recently
              discovered in mathematics or physics. Sometimes I'll
              share a programming project, a simulation, or a model
              I've built to understand a physical phenomenon.
            </p>

            <p className="mt-4 text-lg leading-8 text-gray-600">
              Other times, I'll write about an interesting question,
              an idea that caught my attention, or something that
              made me look at the world a little differently.
            </p>

            <p className="mt-4 text-lg leading-8 text-gray-600">
              I also want to document the things I dream of exploring:
              scientific ideas, experiments I'd like to build,
              problems I'd like to investigate, and questions whose
              answers I'm still searching for.
            </p>

            <p className="mt-4 text-lg leading-8 text-gray-600">
              Not everything here will be a finished project or a
              perfectly polished explanation. Some posts will be
              experiments, unfinished thoughts, or simply things
              I'm trying to understand. I think that's an important
              part of learning.
            </p>

            <p className="mt-4 text-lg leading-8 text-gray-600">
              <span className="font-medium text-gray-900">
                I'm here to learn, build, experiment, question,
                and understand a little more about the universe.
              </span>
            </p>
          </div>
        </section>

        {/* Blog CTA */}
        <section className="pt-4 text-center">
          <a
            href="/blogs"
            className="inline-block rounded-lg border border-gray-300 px-6 py-3 text-sm font-medium text-gray-800 transition hover:bg-gray-100"
          >
            Explore my blog →
          </a>
        </section>
      </div>
    </main>
  );
}
