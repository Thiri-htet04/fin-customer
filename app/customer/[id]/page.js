import Link from "next/link";

export default async function CustomerDetailPage({ params }) {
  // Extract member number from the ID (e.g., "customer3000" -> "3000")
  const memberNumber = params.id.replace('customer', '');
  
  // Use absolute URL for server-side fetch
  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.startsWith('http') 
    ? process.env.NEXT_PUBLIC_API_URL 
    : 'http://localhost:3002/fin-customer/api';
  
  const data = await fetch(`${baseUrl}/customer/member/${memberNumber}`, { cache: "no-store" });
  const customer = await data.json();

  return (
    <div className="m-4">
      <div className="mb-4">
        <Link href="/customer" className="text-blue-600 hover:underline">
          ← Back to Customers
        </Link>
      </div>
      
      <h1 className="text-2xl font-bold mb-4">Customer Details</h1>
      <div className="border border-gray-800 p-6 rounded-lg bg-gray-50 max-w-2xl">
        <div className="mb-4">
          <span className="font-bold text-gray-700">Name:</span> 
          <span className="text-xl text-blue-800 ml-2 font-semibold">{customer.name}</span>
        </div>
        
        <div className="mb-4">
          <span className="font-bold text-gray-700">Date of Birth:</span> 
          <span className="ml-2">{new Date(customer.dateOfBirth).toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}</span>
        </div>
        
        <div className="mb-4">
          <span className="font-bold text-gray-700">Member Number:</span> 
          <span className="ml-2 text-lg font-semibold text-green-700">#{customer.memberNumber}</span>
        </div>
        
        <div className="mb-2">
          <span className="font-bold text-gray-700">Interests:</span> 
          <div className="ml-2 mt-2 flex flex-wrap gap-2">
            {customer.interests.split(',').map((interest, index) => (
              <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                {interest.trim()}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
