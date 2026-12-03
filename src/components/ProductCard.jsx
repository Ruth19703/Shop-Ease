
function ProductCard({ product, onViewDetails }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex h-52 items-center justify-center overflow-hidden bg-[#F3F4F6] p-5">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
        />
      </div>

      <div className="p-5">
        <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold capitalize text-[#C65316]">
          {product.category}
        </span>

        <h2 className="mt-3 line-clamp-1 text-lg font-bold text-[#343A40]">
          {product.title}
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          {product.description}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-xl font-bold text-[#C65316]">
            ${product.price}
          </p>

          <span className="text-sm font-medium text-gray-600">
            ★ {product.rating}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onViewDetails(product.id)}
          className="mt-5 w-full rounded-lg bg-[#343A40] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#C65316]"
        >
          View Product
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
