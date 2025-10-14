"use client";

import wordsData from "@/data/words";
import Link from "next/link";

const Hero = () => {
	return (
		<div className="py-10  bg-[#0f0f1b] text-gray-200 p-4 sm:p-6 md:p-8 max-w-4xl mx-auto font-sans">
			<div className="mb-10 text-center sm:text-left">
				<h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-3">
					📚 700 самых употребительных английских слов
				</h1>
				<p className="text-gray-400 text-lg max-w-2xl">
					Учи по 100 слов в день — утром, днём и вечером! Идеально для
					ежедневной практики.
				</p>
			</div>

			<nav className="space-y-4">
				{wordsData.map((day) => (
					<Link key={day.id} href={`/${day.id}`} className="block">
						<div className="p-5 rounded-xl bg-gradient-to-r from-[#1e1e2e] to-[#25253a] border border-[#3a3a52] text-purple-200   transition-all duration-300 hover:from-[#2a2a3f] hover:to-[#30304a] hover:translate-x-2 hover:shadow-lg hover:shadow-purple-900/30">
							{day.name}
						</div>
					</Link>
				))}
			</nav>
		</div>
	);
};

export default Hero;
