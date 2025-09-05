export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-purple-900 flex items-center justify-center">
      <div className="text-center space-y-4">
        <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mx-auto animate-pulse">
          <div className="w-8 h-8 bg-white rounded opacity-80"></div>
        </div>
        <div className="space-y-2">
          <div className="h-4 bg-white bg-opacity-20 rounded w-32 mx-auto animate-pulse"></div>
          <div className="h-3 bg-white bg-opacity-10 rounded w-24 mx-auto animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}
