
import { useSearchParams } from "react-router-dom";
import {
  useProducts,
  useProductsByCategory,
  useCategories,
} from "../hooks/useProducts";

import ProductCard from "../components/ProductCard";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

function Products() {
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedCategory = searchParams.get("category") || "";

  // Fetch all products
  const allProductsQuery = useProducts();

  // Fetch products for the selected category
  const categoryProductsQuery = useProductsByCategory(
    selectedCategory
  );

  // Fetch categories independently
  const categoriesQuery = useCategories();

  // Use the appropriate query
  const productsQuery = selectedCategory
    ? categoryProductsQuery
    : allProductsQuery;

  const {
    data,
    isPending,
    isError,
    error,
    refetch,
    isFetching,
  } = productsQuery;

  const products = data?.products || [];

  function handleCategoryChange(category) {
    if (category) {
      setSearchParams({ category });
    } else {
      setSearchParams({});
    }
  }

  if (isPending) {
    return (
      <main className="min-h-screen bg-[#FFF8F2] px-6 py-12">
        <div className="mx-auto max-w-7xl">
          <Loading />
        </div>
      </main>
    );
  }

  if (isError) {
    return (
      <main className="min-h-screen bg-[#FFF8F2] px-6 py-12">
        <ErrorMessage
          message={error.message}
          onRetry={refetch}
        />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FFF8F2] px-6 py-12">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10">
          <p className="font-semibold uppercase tracking-wider text-[#C65316]">
            Welcome to ShopEase
          </p>

          <h1 className="mt-2 text-3xl font-extrabold text-[#343A40] sm:text-4xl">
            Explore Our Products
          </h1>

          <p className="mt-3 max-w-2xl text-gray-600">
            Discover quality products at great prices. Find something
            you love today.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => handleCategoryChange("")}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
              !selectedCategory
                ? "bg-[#C65316] text-white"
                : "bg-white text-[#343A40] hover:bg-orange-100"
            }`}
          >
            All Products
          </button>

          {categoriesQuery.data?.map((category) => {
            const slug =
              typeof category === "string"
                ? category
                : category.slug;

            const name =
              typeof category === "string"
                ? category
                : category.name;

            return (
              <button
                key={slug}
                type="button"
                onClick={() => handleCategoryChange(slug)}
                className={`rounded-full px-5 py-2 text-sm font-semibold capitalize transition ${
                  selectedCategory === slug
                    ? "bg-[#C65316] text-white"
                    : "bg-white text-[#343A40] hover:bg-orange-100"
                }`}
              >
                {name}
              </button>
            );
          })}
        </div>

        {categoriesQuery.isError && (
          <p className="mb-5 text-sm text-red-600">
            Categories could not be loaded.
          </p>
        )}

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold capitalize text-[#343A40]">
            {selectedCategory || "All Products"}
          </h2>

          <div className="flex items-center gap-4">
            {isFetching && (
              <span className="flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1.5 text-xs font-semibold text-[#C65316]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#C65316]"></span>
                Refreshing...
              </span>
            )}

            <span className="text-sm text-gray-500">
              {products.length} products
            </span>

            <button
              type="button"
              onClick={() => refetch()}
              disabled={isFetching}
              className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-[#343A40] transition hover:border-[#C65316] hover:text-[#C65316] disabled:opacity-50"
            >
              Refresh
            </button>
          </div>
        </div>

        {products.length === 0 ? (
          <p className="rounded-xl bg-white p-8 text-center text-gray-600">
            No products found in this category.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default Products;
