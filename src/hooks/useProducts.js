
import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import {
  fetchProducts,
  fetchProductsByCategory,
  fetchCategories,
  fetchProductById,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../api/products";

// 1. Query key factory
export const productKeys = {
  all: ["products"],

  lists: () => [...productKeys.all, "list"],

  list: (filters) => [...productKeys.lists(), filters],

  categories: () => [...productKeys.all, "categories"],

  details: () => [...productKeys.all, "detail"],

  detail: (id) => [...productKeys.details(), id],

  related: (category) => [...productKeys.all, "related", category],
};

// 2. Fetch all products
export function useProducts({ limit = 30, skip = 0 } = {}) {
  return useQuery({
    queryKey: productKeys.list({ limit, skip }),
    queryFn: ({ signal }) => fetchProducts({ limit, skip, signal }),
  });
}

// 3. Fetch products by category
export function useProductsByCategory(
  category,
  { limit = 30, skip = 0 } = {}
) {
  return useQuery({
    queryKey: productKeys.list({ category, limit, skip }),
    queryFn: ({ signal }) =>
      fetchProductsByCategory(category, {
        limit,
        skip,
        signal,
      }),
    enabled: Boolean(category),
  });
}

// 4. Fetch all categories
export function useCategories() {
  return useQuery({
    queryKey: productKeys.categories(),
    queryFn: ({ signal }) => fetchCategories({ signal }),
  });
}

// 5. Fetch one product
export function useProduct(id) {
  return useQuery({
    queryKey: productKeys.detail(id),
    queryFn: ({ signal }) => fetchProductById(id, { signal }),
    enabled: Boolean(id),
  });
}

// 6. Dependent query: fetch more products from the same category
export function useProductRecommendations(productId) {
  const productQuery = useProduct(productId);
  const category = productQuery.data?.category;

  const relatedProductsQuery = useQuery({
    queryKey: productKeys.related(category),
    queryFn: ({ signal }) =>
      fetchProductsByCategory(category, {
        limit: 5,
        signal,
      }),
    enabled: Boolean(category),
  });

  return {
    productQuery,
    relatedProductsQuery,
  };
}

// 7. Add a product
export function useAddProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addProduct,

    onSuccess: (newProduct) => {
      queryClient.setQueryData(
        productKeys.list({ limit: 30, skip: 0 }),
        (oldData) => {
          if (!oldData) {
            return oldData;
          }

          return {
            ...oldData,
            products: [newProduct, ...oldData.products],
            total: oldData.total + 1,
          };
        }
      );

      queryClient.setQueryData(
        productKeys.detail(newProduct.id),
        newProduct
      );
    },
  });
}

// 8. Update a product
export function useUpdateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateProduct,

    onSuccess: (updatedProduct) => {
      queryClient.invalidateQueries({
        queryKey: productKeys.lists(),
      });

      queryClient.invalidateQueries({
        queryKey: productKeys.detail(updatedProduct.id),
      });
    },
  });
}

// 9. Delete a product
export function useDeleteProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteProduct,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: productKeys.lists(),
      });
    },
  });
}
