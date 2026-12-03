
import {
  useQuery,
  useInfiniteQuery,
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

// Query key factory
export const productKeys = {
  all: ["products"],
  lists: () => [...productKeys.all, "list"],
  list: (filters) => [...productKeys.lists(), filters],
  infiniteLists: () => [...productKeys.all, "infinite"],
  infiniteList: (filters) => [...productKeys.infiniteLists(), filters],
  categories: () => [...productKeys.all, "categories"],
  details: () => [...productKeys.all, "detail"],
  detail: (id) => [...productKeys.details(), id],
  related: (category) => [...productKeys.all, "related", category],
};

// Fetch all products
export function useProducts({ limit = 30, skip = 0 } = {}) {
  return useQuery({
    queryKey: productKeys.list({ limit, skip }),
    queryFn: ({ signal }) => fetchProducts({ limit, skip, signal }),
  });
}

// Fetch products by category
export function useProductsByCategory(
  category,
  { limit = 30, skip = 0 } = {}
) {
  return useQuery({
    queryKey: productKeys.list({ category, limit, skip }),
    queryFn: ({ signal }) =>
      fetchProductsByCategory(category, { limit, skip, signal }),
    enabled: Boolean(category),
  });
}

// Load all products in batches
export function useInfiniteProducts(limit = 12) {
  return useInfiniteQuery({
    queryKey: productKeys.infiniteList({ limit }),
    initialPageParam: 0,
    queryFn: ({ pageParam, signal }) =>
      fetchProducts({ limit, skip: pageParam, signal }),
    getNextPageParam: (lastPage, allPages, lastPageParam) => {
      const nextSkip = lastPageParam + limit;
      return nextSkip < lastPage.total ? nextSkip : undefined;
    },
  });
}

// Load category products in batches
export function useInfiniteProductsByCategory(category, limit = 12) {
  return useInfiniteQuery({
    queryKey: productKeys.infiniteList({ category, limit }),
    initialPageParam: 0,
    queryFn: ({ pageParam, signal }) =>
      fetchProductsByCategory(category, {
        limit,
        skip: pageParam,
        signal,
      }),
    getNextPageParam: (lastPage, allPages, lastPageParam) => {
      const nextSkip = lastPageParam + limit;
      return nextSkip < lastPage.total ? nextSkip : undefined;
    },
    enabled: Boolean(category),
  });
}

// Fetch categories
export function useCategories() {
  return useQuery({
    queryKey: productKeys.categories(),
    queryFn: ({ signal }) => fetchCategories({ signal }),
  });
}

// Fetch one product
export function useProduct(id) {
  return useQuery({
    queryKey: productKeys.detail(id),
    queryFn: ({ signal }) => fetchProductById(id, { signal }),
    enabled: Boolean(id),
  });
}

// Dependent query: fetch related products
export function useProductRecommendations(productId) {
  const productQuery = useProduct(productId);
  const category = productQuery.data?.category;

  const relatedProductsQuery = useQuery({
    queryKey: productKeys.related(category),
    queryFn: ({ signal }) =>
      fetchProductsByCategory(category, { limit: 5, signal }),
    enabled: Boolean(category),
  });

  return { productQuery, relatedProductsQuery };
}

// Add a product
export function useAddProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addProduct,
    onSuccess: (newProduct) => {
      queryClient.setQueryData(
        productKeys.list({ limit: 30, skip: 0 }),
        (oldData) => {
          if (!oldData) return oldData;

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

// Update a product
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

// Delete a product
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
