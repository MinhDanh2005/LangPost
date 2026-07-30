import Logo from "./Logo";
import NavLink from "./NavLink";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-200 bg-white/80 backdrop-blur-xl">

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-8">

        <Logo />

        <nav className="hidden gap-10 lg:flex">

          <NavLink href="#">
            Product
          </NavLink>

          <NavLink href="#">
            Features
          </NavLink>

          <NavLink href="#">
            Pricing
          </NavLink>

          <NavLink href="#">
            Docs
          </NavLink>

        </nav>

        <button
          className="
          rounded-xl
          bg-black
          px-6
          py-3
          text-sm
          font-medium
          text-white
          transition
          hover:scale-105
          "
        >
          Start Free
        </button>

      </div>

    </header>
  );
}