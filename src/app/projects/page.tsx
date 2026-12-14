import Link from "next/link";
import { projects } from "@/lib/data";

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Mes projets</h1>
          <p className="mt-1 text-gray-600">{projects.length} projets en cours</p>
        </div>
        <Link
          href="/projects/new"
          className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700"
        >
          + Nouveau projet
        </Link>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => {
          const done = project.tasks.filter((t) => t.status === "done").length;
          const total = project.tasks.length;
          const percent = total === 0 ? 0 : Math.round((done / total) * 100);

          return (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              className="rounded-xl border border-gray-200 bg-white p-6 transition hover:shadow-md"
            >
              <h2 className="text-lg font-semibold">{project.name}</h2>
              <p className="mt-2 line-clamp-2 text-sm text-gray-600">
                {project.description}
              </p>
              <div className="mt-6">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>
                    {done}/{total} tâches terminées
                  </span>
                  <span>{percent}%</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-gray-200">
                  <div
                    className="h-2 rounded-full bg-indigo-600"
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}