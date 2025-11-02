"use client";

import wordsData from "@/data/words";
import Link from "next/link";
import { GoChevronRight } from "react-icons/go";

const Study = () => {
  return (
    <div className="!py-10  container">
      <div className="mb-10 text-center sm:text-left">
        <h1 className="text-3xl text-center sm:text-4xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-3">
          📚 700 самых употребительных английских слов
        </h1>
        <p className="text-gray-400 text-center text-lg max-w-2xl">
          Учи по 100 слов в день — утром, днём и вечером! Идеально для
          ежедневной практики.
        </p>
      </div>

      <nav className="space-y-4">
        {wordsData.map((day) => (
          <Link key={day.id} href={`/words/${day.id}`} className="block">
            <div className="flex items-center justify-between p-4 text-lg bg-white rounded-lg   transition text-black">
              <p>🗓 {day.name}</p>
              <p>
                <GoChevronRight size={23} />
              </p>
            </div>
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default Study;
