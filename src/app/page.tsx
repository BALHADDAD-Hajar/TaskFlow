import Link from "next/link";

const features = [
  { title: "Projets organisés", text: "Regroupez toutes vos tâches par projet, au même endroit." },
  { title: "Suivi visuel", text: "Un tableau À faire / En cours / Terminé pour voir l'avancement d'un coup d'œil." },
  { title: "Priorités claires", text: "Marquez les tâches importantes et n'oubliez plus aucune échéance." },
];

export default function Home() {
  return (
    <main>
      <section className="mx-auto max-w-4xl px-6 py-24 text-center">
        <h1 className="text-5xl font-bold tracking-tight">
          Gérez vos projets et vos tâches{" "}
          <span className="text-indigo-600">simplement</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
          TaskFlow vous aide à organiser votre travail, suivre l&apos;avancement
          et tenir vos délais.
        </p>
        <div className="mt-10 flex justify-center gap-4">
          <Link
            href="/register"
            className="rounded-lg bg-indigo-600 px-6 py-3 font-medium text-white hover:bg-indigo-700"
          >
            Commencer gratuitement
          </Link>
          <Link
            href="/projects"
            className="rounded-lg border border-gray-300 bg-white px-6 py-3 font-medium hover:bg-gray-100"
          >
            Voir mes projets
          </Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-24 md:grid-cols-3">
        {features.map((f) => (
          <div key={f.title} className="rounded-xl border border-gray-200 bg-white p-6">
            <h3 className="text-lg font-semibold">{f.title}</h3>
            <p className="mt-2 text-gray-600">{f.text}</p>
          </div>
        ))}
      </section>
    </main>
  );
}