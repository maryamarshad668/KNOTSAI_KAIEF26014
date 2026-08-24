export function DocumentSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {[1, 2, 3].map((i) => (
        <div key={i} className="bg-panel border border-border rounded-xl p-5 animate-pulse">
          <div className="h-4 w-2/3 bg-border rounded mb-3" />
          <div className="h-3 w-1/3 bg-border rounded" />
        </div>
      ))}
    </div>
  );
}

export function MessageSkeleton() {
  return (
    <div className="flex gap-3 items-start animate-pulse">
      <div className="w-8 h-8 rounded-full bg-border" />
      <div className="flex-1 space-y-2">
        <div className="h-3 w-3/4 bg-border rounded" />
        <div className="h-3 w-1/2 bg-border rounded" />
      </div>
    </div>
  );
}
