export default function Hero() {
return (
<section className="h-screen flex flex-col justify-center items-center text-center px-6">
<h1 className="text-5xl md:text-7xl font-bold tracking-wide text-white">
VyomGarud
</h1>
<p className="mt-4 max-w-2xl text-gray-300 text-lg md:text-2xl">
Advanced UAV Systems • Precision Engineering • Military‑Grade Autonomy
</p>
<button className="mt-8 px-8 py-3 bg-[#ff7b00] text-black font-semibold rounded-lg hover:bg-orange-600 transition">
Explore More
</button>
</section>
);
}