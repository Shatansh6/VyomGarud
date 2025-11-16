const items = [
{
title: "Autonomous UAVs",
desc: "Long‑range, high‑precision autonomous drones built for mission reliability.",
},
{
title: "Secure Communication",
desc: "Robust, encrypted data links ensuring uninterrupted field operation.",
},
{
title: "Aerial Intelligence",
desc: "Real‑time telemetry, mapping, and data collection for tactical decisions.",
},
];


export default function Capabilities() {
return (
<section className="py-20 px-6">
<h2 className="text-center text-3xl font-semibold text-[#ff7b00] mb-10">
Capabilities
</h2>
<div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
{items.map((item, i) => (
<div
key={i}
className="bg-[#1a1a1a] p-6 rounded-xl border border-gray-800 hover:scale-105 transition"
>
<h3 className="text-xl font-semibold mb-2 text-white">{item.title}</h3>
<p className="text-gray-400">{item.desc}</p>
</div>
))}
</div>
</section>
);
}