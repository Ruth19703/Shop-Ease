
function ErrorMessage({
  message = "We couldn't load the products. Please try again.",
  onRetry,
}) {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center rounded-2xl border border-red-200 bg-white px-6 py-10 text-center shadow-sm">
      <div
        className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-orange-100 text-2xl font-bold text-[#C65316]"
        aria-hidden="true"
      >
        !
      </div>

      <h2 className="text-xl font-bold text-[#343A40]">
        Something went wrong
      </h2>

      <p role="alert" className="mt-2 text-sm text-gray-600">
        {message}
      </p>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-6 rounded-lg bg-[#C65316] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#a94310] focus:outline-none focus:ring-2 focus:ring-[#C65316] focus:ring-offset-2"
        >
          Try again
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
