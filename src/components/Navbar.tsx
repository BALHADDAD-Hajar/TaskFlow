import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold text-indigo-600">
          TaskFlow
        </Link>
        <div className="flex items-center gap-4 text-sm font-medium">
          <Link href="/projects" className="text-gray-600 hover:text-gray-900">
            Projets
          </Link>
          <Link href="/login" className="text-gray-600 hover:text-gray-900">
            Connexion
          </Link>
          <Link
            href="/register"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
          >
            Créer un compte
          </Link>
        </div>
      </nav>
    </header>
  );
}