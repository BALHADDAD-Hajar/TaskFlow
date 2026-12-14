import Link from "next/link";

export default function RegisterPage() {
  return (
    <main className="mx-auto max-w-md px-6 py-16">
      <h1 className="text-center text-3xl font-bold">Créer un compte</h1>
      <p className="mt-2 text-center text-gray-600">Commencez à organiser vos projets.</p>

      <form className="mt-8 space-y-5 rounded-xl border border-gray-200 bg-white p-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium">Nom complet</label>
          <input
            id="name"
            type="text"
            placeholder="Votre nom"
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-indigo-600"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium">E-mail</label>
          <input
            id="email"
            type="email"
            placeholder="vous@exemple.com"
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-indigo-600"
          />
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-medium">Mot de passe</label>
          <input
            id="password"
            type="password"
            placeholder="8 caractères minimum"
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-indigo-600"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-lg bg-indigo-600 py-2.5 font-medium text-white hover:bg-indigo-700"
        >
          Créer mon compte
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-gray-600">
        Déjà inscrit ?{" "}
        <Link href="/login" className="font-medium text-indigo-600 hover:underline">
          Se connecter
        </Link>
      </p>
    </main>
  );
}