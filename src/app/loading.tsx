export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="relative">
        {/* Spinner */}
        <div className="w-12 h-12 rounded-full border-4 border-data-blue/20 border-t-data-blue animate-spin" />
        
        {/* Logo center */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-4 h-4 rounded-sm bg-gradient-to-br from-data-blue to-teal" />
        </div>
      </div>
      
      {/* Loading text */}
      <span className="sr-only">Loading...</span>
    </div>
  );
}

