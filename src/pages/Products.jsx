
import { useState } from "react";
import { useProducts, useCategories } from "../hooks/useProducts";
import ProductCard from "../components/ProductCard";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

function Products() {
  const [selectedCategory, setSelectedCategory] = useState("");

  // Parallel queries: products and categories load independently.
  const productsQuery = useProducts();
  const categoriesQuery = useCategories();

  const {
    data: productsData,
    isPending: productsLoading,
    isError,
    error,
    refetch,
  } = productsQuery;

  const products = productsData?.products || [];

  const filteredProducts = selectedCategory
    ? products.filter(
        (product) => product.category === selectedCategory
      )
    : products;

  if (productsLoading) {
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
          onRetry={() => refetch()}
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
            onClick={() => setSelectedCategory("")}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
              selectedCategory === ""
                ? "bg-[#C65316] text-white"
                : "bg-white text-[#343A40] hover:bg-orange-100"
            }`}
          >
            All Products
          </button>

          {categoriesQuery.data?.map((category) => {
            const categoryName =
              typeof category === "string" ? category : category.slug;

            const categoryLabel =
              typeof category === "string" ? category : category.name;

            return (
              <button
                key={categoryName}
                type="button"
                onClick={() => setSelectedCategory(categoryName)}
                className={`rounded-full px-5 py-2 text-sm font-semibold capitalize transition ${
                  selectedCategory === categoryName
                    ? "bg-[#C65316] text-white"
                    : "bg-white text-[#343A40] hover:bg-orange-100"
                }`}
              >
                {categoryLabel}
              </button>
            );
          })}
        </div>

        {categoriesQuery.isError && (
          <p className="mb-5 text-sm text-red-600">
            Categories could not be loaded. You can still browse products.
          </p>
        )}

        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-[#343A40]">
            {selectedCategory
              ? selectedCategory
              : "All Products"}
          </h2>

          <p className="text-sm text-gray-500">
            {filteredProducts.length} products
          </p>
        </div>

        {filteredProducts.length === 0 ? (
          <p className="rounded-xl bg-white p-8 text-center text-gray-600">
            No products found in this category.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default Products;
