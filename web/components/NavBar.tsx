import Link from "next/link";

export function NavBar() {
  return (
    <header className="border-b bg-white/80 backdrop-blur sticky top-0 z-20">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tight">
          Kandi
        </Link>

        <nav className="flex items-center gap-4 text-sm md:text-base">
          <Link href="/mission" className="text-gray-700 hover:text-black transition-colors">
            Mission
          </Link>

          <Link href="/careers" className="text-gray-700 hover:text-black transition-colors">
            Careers
          </Link>

          <Link href="/current_raves" className="text-gray-700 hover:text-black transition-colors">
            Current Raves
          </Link>

          <Link href="/the_team" className="text-gray-700 hover:text-black transition-colors">
            The Team
          </Link>
        </nav>
      </div>
    </header>
  );
}