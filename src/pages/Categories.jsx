
import { useNavigate } from "react-router-dom";
import { useCategories } from "../hooks/useProducts";
import ErrorMessage from "../components/ErrorMessage";
import Loading from "../components/Loading";

function Categories() {
  const navigate = useNavigate();
  const { data, isPending, isError, error, refetch } = useCategories();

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

  return (
    <main className="min-h-screen bg-[#FFF8F2] px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <p className="font-semibold uppercase tracking-wider text-[#C65316]">
          ShopEase Collections
        </p>

        <h1 className="mt-2 text-3xl font-extrabold text-[#343A40] sm:text-4xl">
          Explore Categories
        </h1>

        <p className="mt-3 text-gray-600">
          Browse our product collections and find what you need.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {data?.map((category) => {
            const slug =
              typeof category === "string" ? category : category.slug;

            const name =
              typeof category === "string" ? category : category.name;

            return (
              <button
                key={slug}
                type="button"
                onClick={() => navigate(`/products?category=${encodeURIComponent(slug)}`)}
                className="rounded-2xl border border-gray-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:border-[#C65316] hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-2xl text-[#C65316]">
                  ◈
                </div>

                <h2 className="mt-5 text-lg font-bold capitalize text-[#343A40]">
                  {name}
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  Explore products in this collection.
                </p>

                <span className="mt-5 inline-block text-sm font-semibold text-[#C65316]">
                  View Products →
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </main>
  );
}

export default Categories;
