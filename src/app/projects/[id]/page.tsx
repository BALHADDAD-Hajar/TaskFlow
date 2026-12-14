import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, type Priority, type Status } from "@/lib/data";

const columns: { key: Status; label: string; color: string }[] = [
  { key: "todo", label: "À faire", color: "bg-gray-400" },
  { key: "doing", label: "En cours", color: "bg-amber-500" },
  { key: "done", label: "Terminé", color: "bg-green-500" },
];

const priorityStyle: Record<Priority, string> = {
  Haute: "bg-red-100 text-red-700",
  Moyenne: "bg-amber-100 text-amber-700",
  Basse: "bg-green-100 text-green-700",
};

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projects.find((p) => p.id === Number(id));

  if (!project) notFound();

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <Link href="/projects" className="text-sm text-indigo-600 hover:underline">
        ← Retour aux projets
      </Link>

      <div className="mt-4 flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold">{project.name}</h1>
          <p className="mt-1 text-gray-600">{project.description}</p>
        </div>
        <button className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700">
          + Ajouter une tâche
        </button>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {columns.map((col) => {
          const tasks = project.tasks.filter((t) => t.status === col.key);
          return (
            <section key={col.key} className="rounded-xl bg-gray-100 p-4">
              <div className="mb-4 flex items-center gap-2">
                <span className={`h-3 w-3 rounded-full ${col.color}`} />
                <h2 className="font-semibold">{col.label}</h2>
                <span className="ml-auto text-sm text-gray-500">{tasks.length}</span>
              </div>

              <div className="space-y-3">
                {tasks.map((task) => (
                  <article
                    key={task.id}
                    className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
                  >
                    <h3 className="font-medium">{task.title}</h3>
                    <div className="mt-3 flex items-center justify-between text-sm">
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-medium ${priorityStyle[task.priority]}`}
                      >
                        {task.priority}
                      </span>
                      <span className="text-gray-500">{task.due}</span>
                    </div>
                  </article>
                ))}
                {tasks.length === 0 && (
                  <p className="text-sm text-gray-500">Aucune tâche</p>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}