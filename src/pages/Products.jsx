
import { useState } from "react";
import { useSearchParams } from "react-router-dom";

import {
  useProducts,
  useProductsByCategory,
  useCategories,
  useProductRecommendations,
} from "../hooks/useProducts";

import ProductCard from "../components/ProductCard";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedProductId, setSelectedProductId] = useState(null);

  const selectedCategory = searchParams.get("category") || "";

  const allProductsQuery = useProducts();
  const categoryProductsQuery = useProductsByCategory(selectedCategory);
  const categoriesQuery = useCategories();

  // Product details and dependent recommendations query
  const {
    productQuery,
    relatedProductsQuery,
  } = useProductRecommendations(selectedProductId);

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
        <ErrorMessage message={error.message} onRetry={refetch} />
      </main>
    );
  }

  const selectedProduct = productQuery.data;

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
            Discover quality products at great prices. Find something you love today.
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
              typeof category === "string" ? category : category.slug;

            const name =
              typeof category === "string" ? category : category.name;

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
              <span className="rounded-full bg-orange-100 px-3 py-1.5 text-xs font-semibold text-[#C65316]">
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
                onViewDetails={setSelectedProductId}
              />
            ))}
          </div>
        )}
      </div>

      {selectedProductId && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4">
          <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <button
              type="button"
              onClick={() => setSelectedProductId(null)}
              className="absolute right-4 top-4 rounded-full bg-gray-100 px-3 py-1 text-xl text-gray-600 hover:bg-gray-200"
              aria-label="Close product details"
            >
              ×
            </button>

            {productQuery.isPending ? (
              <p className="py-12 text-center text-gray-600">
                Loading product details...
              </p>
            ) : productQuery.isError ? (
              <ErrorMessage
                message={productQuery.error.message}
                onRetry={() => productQuery.refetch()}
              />
            ) : selectedProduct ? (
              <>
                <div className="pt-6">
                  <img
                    src={selectedProduct.thumbnail}
                    alt={selectedProduct.title}
                    className="mx-auto h-64 w-full object-contain"
                  />

                  <span className="mt-5 inline-block rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold capitalize text-[#C65316]">
                    {selectedProduct.category}
                  </span>

                  <h2 className="mt-3 text-2xl font-bold text-[#343A40]">
                    {selectedProduct.title}
                  </h2>

                  <p className="mt-3 text-gray-600">
                    {selectedProduct.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between">
                    <p className="text-2xl font-extrabold text-[#C65316]">
                      ${selectedProduct.price}
                    </p>

                    <span className="font-semibold text-gray-600">
                      ★ {selectedProduct.rating}
                    </span>
                  </div>
                </div>

                <div className="mt-10 border-t border-gray-200 pt-6">
                  <h3 className="text-xl font-bold text-[#343A40]">
                    More from this category
                  </h3>

                  {relatedProductsQuery.isPending ? (
                    <p className="mt-4 text-sm text-gray-500">
                      Finding related products...
                    </p>
                  ) : relatedProductsQuery.isError ? (
                    <p className="mt-4 text-sm text-red-600">
                      Could not load related products.
                    </p>
                  ) : (
                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {(relatedProductsQuery.data?.products || [])
                        .filter((product) => product.id !== selectedProduct.id)
                        .slice(0, 4)
                        .map((product) => (
                          <button
                            key={product.id}
                            type="button"
                            onClick={() => setSelectedProductId(product.id)}
                            className="flex items-center gap-4 rounded-xl border border-gray-200 p-3 text-left transition hover:border-[#C65316] hover:bg-orange-50"
                          >
                            <img
                              src={product.thumbnail}
                              alt={product.title}
                              className="h-20 w-20 object-contain"
                            />

                            <div>
                              <p className="font-semibold text-[#343A40]">
                                {product.title}
                              </p>

                              <p className="mt-1 font-bold text-[#C65316]">
                                ${product.price}
                              </p>
                            </div>
                          </button>
                        ))}
                    </div>
                  )}
                </div>
              </>
            ) : null}
          </div>
        </div>
      )}
    </main>
  );
}

export default Products;
