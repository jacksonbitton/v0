export default function Loading() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="h-9 w-64 bg-gray-200 rounded animate-pulse"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="h-28 bg-gray-200 rounded-md animate-pulse"></div>
        <div className="h-28 bg-gray-200 rounded-md animate-pulse"></div>
        <div className="h-28 bg-gray-200 rounded-md animate-pulse"></div>
      </div>

      <div className="h-96 bg-gray-200 rounded-md animate-pulse"></div>
      <div className="h-72 bg-gray-200 rounded-md animate-pulse"></div>
    </div>
  )
}
