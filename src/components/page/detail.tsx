"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import wordsData from "@/data/words";
import { GoChevronLeft } from "react-icons/go";

export default function Detail() {
	const params = useParams<{ id: string }>();
	const id = Number(params.id);
	const day = wordsData.find((d) => d.id === id);

	const speakWord = (text: string) => {
		const utterance = new SpeechSynthesisUtterance(text);
		utterance.lang = "en-US"; // язык произношения
		utterance.rate = 0.9; // скорость речи (1 — стандарт)
		utterance.pitch = 1; // высота тона
		speechSynthesis.speak(utterance);
	};

	if (!day) {
		return (
			<div className="min-h-screen bg-[#0f0f1b] text-gray-200 p-4 sm:p-6 md:p-8 max-w-4xl mx-auto font-sans">
				<h2 className="text-2xl font-bold text-red-400 mb-4">
					День не найден 😢
				</h2>
				<Link
					href="/"
					className="text-purple-400 font-bold hover:text-purple-300 transition inline-flex items-center gap-2">
					⬅ Вернуться на главную
				</Link>
			</div>
		);
	}

	return (
		<div className="container font-sans">
			<div className="mb-8">
				<Link
					href="/words"
					className="flex items-center text-3xl font-bold  text-white mb-2 mt-4">
					<GoChevronLeft size={40} /> {day.name}
				</Link>

				<p className="text-gray-400">
					Количество слов:{" "}
					<span className="font-semibold text-white">{day.words.length}</span>
				</p>
			</div>

			<ul className="space-y-3 text-[#3b3b3b]">
				{day.words.map((word, index) => (
					<li
						key={index}
						onClick={() => speakWord(word.en)}
						className="flex items-center border-2 hover:border-[#1100ff] hover:bg-[#dbdbdb] text-[20px] justify-between p-2 rounded-xl bg-white transition-all h-[60px] duration-200  ">
						<span className="font-mono  text-right">{index + 1}.</span>
						<h1 className="font-semibold text-[18px] min-w-[100px] flex-1 pl-1 truncate">
							{word.en}
						</h1>
						<p className="flex-2 text-[18px] text-start pl-4 truncate">
							{word.ru}
						</p>
					</li>
				))}
			</ul>
		</div>
	);
}
