export default function Loading() {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none bg-orange-800/50">
      <div className="w-12 h-12 border-4 border-t-gray-400 border-gray-200 rounded-full animate-spin"></div>
    </div>
  );
}
