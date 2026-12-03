
import { NavLink } from "react-router-dom";

function Navbar() {
  const linkStyle = ({ isActive }) =>
    `text-sm font-semibold transition ${
      isActive
        ? "text-[#C65316]"
        : "text-[#343A40] hover:text-[#C65316]"
    }`;

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <NavLink to="/products" className="text-2xl font-extrabold tracking-tight text-[#343A40]">
          Shop<span className="text-[#C65316]">Ease</span>
        </NavLink>

        <div className="flex flex-wrap items-center gap-6">
          <NavLink to="/products" className={linkStyle}>
            Products
          </NavLink>

          <NavLink to="/categories" className={linkStyle}>
            Categories
          </NavLink>

          <NavLink to="/add-product" className={linkStyle}>
            Add Product
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
