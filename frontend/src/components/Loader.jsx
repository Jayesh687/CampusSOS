function Loader() {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      <p className="text-gray-500 text-lg font-medium">Loading...</p>
    </div>
  );
}

export default Loader;