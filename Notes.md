# ShopEase – Week 9 Day 3: TanStack Query

## 1. Project Overview

ShopEase is a React-based e-commerce application that displays products from the DummyJSON API.

The purpose of this assignment was to learn how to use **TanStack Query** to manage server state in React. We migrated product fetching to TanStack Query and implemented caching, loading states, category filtering, dependent queries, and mutations.

**API used:** https://dummyjson.com

**Technologies:**
- React
- Vite
- Tailwind CSS
- JavaScript
- TanStack Query
- TanStack Query Devtools
- React Router DOM

---

## 2. Step 1 – Install and Configure TanStack Query

We installed the TanStack Query packages:

- `@tanstack/react-query`
- `@tanstack/react-query-devtools`

We configured a `QueryClient` in `src/App.jsx`.

The QueryClient controls how queries behave, including their caching time and retry settings.

We added `QueryClientProvider` to make the QueryClient available throughout the application.

We also added `ReactQueryDevtools` so that we could inspect queries, their status, and cached data while developing.

Our configuration uses a five-minute `staleTime`. This means successfully fetched data is considered fresh for five minutes.

**What we learned:** QueryClientProvider provides a shared query cache to the application, while Devtools helps us inspect and understand that cache.

---

## 3. Step 2 – Fetch the Product List with useQuery

Previously, product fetching required manually managing data, loading, and error states with React state and `useEffect`.

We moved the fetching logic into the custom hook `useProducts` in:

`src/hooks/useProducts.js`

The hook uses `useQuery` to fetch products through the API function in:

`src/api/products.js`

We used the following query states:

- `isPending`: indicates that the query has no data yet and is waiting for its first successful result.
- `isFetching`: indicates that a request is currently running, including background refetches.
- `isError`: indicates that the request failed.
- `data`: contains the fetched product information.

We created a skeleton loading component in:

`src/components/Loading.jsx`

The Products page displays the skeleton when `isPending` is true.

We also added a refresh indicator when `isFetching` is true.

**What we learned:** TanStack Query manages server-state loading and error states, reducing the need for manual state management.

---

## 4. Step 3 – Product Details and Caching

We created the `useProduct(id)` custom hook in:

`src/hooks/useProducts.js`

It fetches one product using its ID.

The query key is:

`["products", "detail", id]`

The query function calls `fetchProductById` from `src/api/products.js`.

We used:

`enabled: Boolean(id)`

This prevents the query from running when no product ID is available.

The Products page displays the selected product's details in a popup.

We can open and close the same product without needing to create another query for that product.

With the configured five-minute `staleTime`, reopening the same product while its cached data is fresh should reuse that data rather than sending another request.

We use TanStack Query Devtools and the browser Network tab to verify this behavior.

**What we learned:** Query keys identify cached queries. Reusing the same key allows TanStack Query to reuse cached data.

---

## 5. Step 4 – Category Filtering and Caching

We implemented category filtering using `useProductsByCategory`.

The selected category is included in the query key:

`["products", "list", { category, limit, skip }]`

This ensures that each category has its own cached query result.

We also created a `useCategories` hook to fetch the available categories.

The Categories page allows users to browse categories and navigate to the Products page with the selected category.

When users switch between categories, TanStack Query can reuse previously fetched results while they remain fresh.

**What we learned:** Query keys must include the variables that affect the fetched data. This allows different filters to have separate cache entries.

---

## 6. Step 5 – Dependent Queries

We implemented a dependent query using:

`useProductRecommendations(productId)`

The first query fetches the selected product's details.

After the product details are available, we read its category.

The second query fetches more products from the same category.

We used:

`enabled: Boolean(category)`

This ensures that the related-products query waits until the first query provides a category.

The Products page displays the related products under **More from this category**.

**What we learned:** The `enabled` option allows one query to wait for data from another query before executing.

---

## 7. Step 6 – Add Product with useMutation

We implemented product creation using `useMutation` in:

`src/hooks/useProducts.js`

The mutation calls the `addProduct` API function in:

`src/api/products.js`

The Add Product page is located at:

`src/pages/AddProduct.jsx`

It includes a form for:
- Product title
- Description
- Price
- Category
- Product image URL

We handled three mutation states:

- `isPending`: displays "Adding Product..." while the request is running.
- `isError`: displays an error message if the request fails.
- `isSuccess`: displays a success message after the request succeeds.

After a successful mutation, we use `queryClient.setQueryData` to update the cached product list immediately.

We also add the new product to its detail cache using its returned ID.

**Important:** DummyJSON simulates adding products. It does not permanently save the new product on its server. Updating the cache allows us to demonstrate how the interface can respond immediately without waiting for a new list request.

**What we learned:** `useMutation` handles operations that change server data, while `setQueryData` lets us update cached data directly.

---

## 8. Step 7 – Fetching Code Comparison

Before TanStack Query, fetching data with `useEffect` usually required manually managing:
- Data state
- Loading state
- Error state
- The fetch request
- State updates after the request
- Cleanup when necessary

After the migration, TanStack Query manages the query lifecycle and caching.

The product-list fetching logic is now organized into a reusable custom hook called `useProducts`.

### Line count comparison

The original pre-migration `useEffect` implementation was not preserved in the current project files, so its exact line count cannot be verified yet.

| Implementation | Fetching code |
|---|---|
| Before TanStack Query | Original useEffect implementation – line count to be recovered from the earlier version |
| After TanStack Query | Reusable `useProducts` hook using `useQuery` |

To complete the exact comparison, recover the earlier implementation from Git history if available and count its lines. Count the equivalent fetching logic in the current hook rather than counting unrelated UI code.

---

## 9. Project File Organization

Important files used in this assignment:

```text
src/
├── api/
│   └── products.js
├── components/
│   ├── ErrorMessage.jsx
│   ├── Loading.jsx
│   ├── Navbar.jsx
│   └── ProductCard.jsx
├── hooks/
│   └── useProducts.js
├── pages/
│   ├── AddProduct.jsx
│   ├── Categories.jsx
│   └── Products.jsx
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

The `main.jsx` entry point was kept unchanged.

---

## 10. Conclusion

Through this assignment, we learned how to use TanStack Query to manage server state in a React application.

We practiced:
- Configuring QueryClientProvider and Devtools.
- Fetching data with `useQuery`.
- Handling pending, fetching, and error states.
- Creating reusable custom query hooks.
- Managing query keys and caching.
- Fetching product details.
- Filtering products by category.
- Creating dependent queries with `enabled`.
- Handling mutations with `useMutation`.
- Updating cached data with `setQueryData`.

TanStack Query makes data fetching and caching easier to organize, reuse, and maintain in React applications.