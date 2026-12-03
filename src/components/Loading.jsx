
function Loading() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
        >
          {/* Product image skeleton */}
          <div className="h-52 bg-gray-200"></div>

          <div className="space-y-4 p-5">
            {/* Category */}
            <div className="h-3 w-1/4 rounded bg-gray-200"></div>

            {/* Product title */}
            <div className="h-5 w-3/4 rounded bg-gray-200"></div>

            {/* Description */}
            <div className="space-y-2">
              <div className="h-3 w-full rounded bg-gray-200"></div>
              <div className="h-3 w-2/3 rounded bg-gray-200"></div>
            </div>

            {/* Price and button */}
            <div className="flex items-center justify-between pt-3">
              <div className="h-6 w-20 rounded bg-gray-200"></div>
              <div className="h-9 w-24 rounded-lg bg-gray-200"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Loading;
