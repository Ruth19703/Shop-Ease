
function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="/" className="text-2xl font-extrabold tracking-tight text-[#343A40]">
          Shop<span className="text-[#C65316]">Ease</span>
        </a>

        <div className="flex items-center gap-6">
          <a
            href="/"
            className="text-sm font-semibold text-[#343A40] transition hover:text-[#C65316]"
          >
            Products
          </a>

          <span className="rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-[#C65316]">
            Welcome!
          </span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
