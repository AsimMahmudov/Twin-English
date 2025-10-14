import React from "react";
import Link from "next/link";

const weeks = [
	{ id: 1, title: "Основы английской грамматики" },
	{ id: 2, title: "Present Simple" },
	{ id: 3, title: "Present Continuous" },
	{ id: 4, title: "Past Simple" },
	{ id: 5, title: "Past Continuous" },
	{ id: 6, title: "Present Perfect" },
	{ id: 7, title: "Present Perfect Continuous" },
	{ id: 8, title: "Past Perfect" },
	{ id: 9, title: "Past Perfect Continuous" },
	{ id: 10, title: "Passive Voice" },
	{ id: 11, title: "Reported Speech" },
	{ id: 12, title: "Future Forms" },
];

export default function Grammar() {
	return (
		<section className="container !py-10">
			<h1 className="text-3xl font-bold mb-6 text-center text-white">
				📚 Английская грамматика — 12 недель
			</h1>

			<div className="flex flex-col gap-2">
				{weeks.map((week) => (
					<Link
						key={week.id}
						href={`/grammar/week-${week.id}`}
						className="block p-4 bg-white rounded-lg   transition">
						🗓 Неделя {week.id} — {week.title}
					</Link>
				))}
			</div>
		</section>
	);
}
