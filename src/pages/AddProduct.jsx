
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAddProduct } from "../hooks/useProducts";

function AddProduct() {
  const navigate = useNavigate();
  const addProductMutation = useAddProduct();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
    thumbnail: "",
  });

  const [errorMessage, setErrorMessage] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");

    addProductMutation.mutate(
      {
        ...formData,
        price: Number(formData.price),
      },
      {
        onSuccess: () => {
          navigate("/products");
        },
        onError: (error) => {
          setErrorMessage(error.message);
        },
      }
    );
  }

  return (
    <main className="min-h-screen bg-[#FFF8F2] px-6 py-12">
      <div className="mx-auto max-w-3xl">
        <p className="font-semibold uppercase tracking-wider text-[#C65316]">
          ShopEase Management
        </p>

        <h1 className="mt-2 text-3xl font-extrabold text-[#343A40]">
          Add New Product
        </h1>

        <p className="mt-3 text-gray-600">
          Enter the product information below to add a new product.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#343A40]">
              Product Title
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter product title"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#C65316] focus:ring-2 focus:ring-orange-100"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#343A40]">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your product"
              rows="4"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#C65316] focus:ring-2 focus:ring-orange-100"
            />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#343A40]">
                Price ($)
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="0.00"
                min="0.01"
                step="0.01"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#C65316] focus:ring-2 focus:ring-orange-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#343A40]">
                Category
              </label>
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder="e.g. beauty"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#C65316] focus:ring-2 focus:ring-orange-100"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#343A40]">
              Product Image URL
            </label>
            <input
              type="url"
              name="thumbnail"
              value={formData.thumbnail}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#C65316] focus:ring-2 focus:ring-orange-100"
            />
          </div>

          {errorMessage && (
            <p role="alert" className="text-sm text-red-600">
              {errorMessage}
            </p>
          )}

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="submit"
              disabled={addProductMutation.isPending}
              className="flex-1 rounded-lg bg-[#C65316] px-6 py-3 font-semibold text-white transition hover:bg-[#a94310] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {addProductMutation.isPending ? "Adding Product..." : "Add Product"}
            </button>

            <button
              type="button"
              onClick={() => navigate("/products")}
              className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-[#343A40] transition hover:bg-gray-100"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

export default AddProduct;
