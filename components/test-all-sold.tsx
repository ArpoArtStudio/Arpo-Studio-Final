"use client"

export default function TestAllSold() {
  return (
    <div className="min-h-screen bg-white p-8">
      <h1 className="text-4xl font-bold text-black mb-8">ALL SOLD TEST PAGE</h1>
      <p className="text-lg text-black mb-4">If you can see this, the routing works.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
          <div key={item} className="border border-black p-4 rounded">
            <div className="bg-gray-200 h-32 mb-2 rounded flex items-center justify-center">
              <span className="text-gray-600">Item {item}</span>
            </div>
            <h3 className="font-bold">Test Item {item}</h3>
            <p className="text-sm text-gray-600">Price: {item}.5 ETH</p>
          </div>
        ))}
      </div>
      
      <div className="mt-8 p-4 bg-gray-100 rounded">
        <h2 className="text-xl font-bold mb-2">Debug Info</h2>
        <p>• Page loaded successfully</p>
        <p>• Route: /all-sold</p>
        <p>• Component: TestAllSold</p>
      </div>
    </div>
  )
}
