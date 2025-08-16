import Image from 'next/image';
import Link from "next/link";

export default function Homepage() {
  return (
    <main className="flex flex-col items-center w-full">
     
      <section className="w-full bg-white py-12 flex flex-col items-center gap-4">
        <Image
          src="/icon.png"
          alt="ETG Logo"
          width={100}
          height={100}
          className="rounded-full shadow-lg"
        />

        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-center tracking-tight">
          Welcome to EasyTeddy Gadgets
        </h1>
        <p className="text-gray-600 text-lg">Gadgets Shopped Easy!</p>
      <span>
  <Link href="/shop" className="text-blue-600 hover:underline font-medium px-4 py-2">Shop Now</Link>
</span>
    
      </section>

      
      <section className="w-full bg-gray-50 py-12 flex flex-col items-center gap-8">
        <h2 className="text-2xl font-bold text-blue-700 mb-4">Why Shop With Us?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">

          <div className="flex flex-col items-center bg-white p-6 rounded-xl shadow-md">
            <span className="text-4xl mb-2">🚚</span>
            <h3 className="font-semibold text-lg mb-1">Fast Delivery</h3>
            <p className="text-gray-500 text-center">Get your gadgets delivered quickly and safely to your doorstep.</p>
          </div>

          <div className="flex flex-col items-center bg-white p-6 rounded-xl shadow-md">
            <span className="text-4xl mb-2">💸</span>
            <h3 className="font-semibold text-lg mb-1">Best Prices</h3>
            <p className="text-gray-500 text-center">Competitive pricing on all the latest tech and accessories.</p>
          </div>

          <div className="flex flex-col items-center bg-white p-6 rounded-xl shadow-md">
            <span className="text-4xl mb-2">⭐</span>
            <h3 className="font-semibold text-lg mb-1">Trusted Service</h3>
            <p className="text-gray-500 text-center">Thousands of happy customers and top-rated support.</p>
          </div>
        </div>
      </section>

     
      <section className="w-full bg-white py-12 flex flex-col items-center gap-8 border-t border-gray-100">
        <h2 className="text-2xl font-bold text-purple-700 mb-4">What Our Customers Say</h2>

        <div className="flex flex-col md:flex-row gap-6 w-full max-w-4xl justify-center">

          <div className="bg-gray-50 p-6 rounded-xl shadow-md flex-1">
            <p className="italic text-gray-700 mb-2">“Super fast delivery and the best prices I’ve seen. Highly recommend EasyTeddy Gadgets!”</p>
            <span className="font-semibold text-gray-900">— Tobi, Lagos</span>
          </div>

          <div className="bg-gray-50 p-6 rounded-xl shadow-md flex-1">
            <p className="italic text-gray-700 mb-2">“Customer service was amazing and my phone arrived in perfect condition.”</p>
            <span className="font-semibold text-gray-900">— Tomiwa, Abuja</span>
          </div>

        </div>
      </section>
    </main>
  );
}
