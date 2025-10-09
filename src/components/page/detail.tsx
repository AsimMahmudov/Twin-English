"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import wordsData from "@/data/words";
import { AiFillSound } from "react-icons/ai";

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
          className="text-purple-400 font-bold hover:text-purple-300 transition inline-flex items-center gap-2"
        >
          ⬅ Вернуться на главную
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f0f1b] text-gray-200 p-4 sm:p-6 md:p-8 max-w-4xl mx-auto font-sans">
      <header className="mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-purple-400 font-bold hover:text-purple-300 transition"
        >
          ⬅ Назад к списку дней
        </Link>
        <h1 className="text-3xl font-bold text-purple-300 mb-2 mt-4">
          📅 {day.name}
        </h1>
        <p className="text-gray-400">
          Количество слов:{" "}
          <span className="font-semibold text-white">{day.words.length}</span>
        </p>
      </header>

      <ul className="space-y-3">
        {day.words.map((word, index) => (
          <li
            key={index}
            className="flex items-center gap-2 text-[20px] justify-between p-2 rounded-xl bg-[#1e1e2e] hover:bg-[#25253a] transition-all h-[60px] duration-200 border border-[#2d2d44]"
          >
            <span className="text-gray-400 font-mono w-6 text-right">
              {index + 1}.
            </span>
            <strong className="text-purple-200 font-semibold min-w-[100px] flex-1 pl-3 truncate">
              {word.en}
            </strong>
            <span className="text-gray-300 flex-2 text-start pl-4 truncate">
              {word.ru}
            </span>
            <button
              onClick={() => speakWord(word.en)}
              className="text-gray-300 hover:text-purple-400 flex items-center justify-center rounded-[10px] transition cursor-pointer h-[100%] w-[45px] bg-blue-950"
            >
              <AiFillSound size={25} />
            </button>
          </li>
        ))}
      </ul>

      <footer className="mt-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-purple-400 font-bold hover:text-purple-300 transition"
        >
          ⬅ Назад к списку дней
        </Link>
      </footer>
    </div>
  );
}
