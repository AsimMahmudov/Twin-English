import Image from "next/image";
import Link from "next/link";
import gif from "@/assets/images/gif.gif";

const Hero = () => {
  return (
    <div className="!py-10 container text-center">
      {/* Декоративная иконка сверху (опционально) */}
      <div className="mb-6 flex justify-center">
        <div className=" relative  overflow-hidden w-full max-w-[150px] h-[150px] rounded-full">
          <Image src={gif} fill className=" object-cover" alt="imf" />
        </div>
      </div>

      <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
        Учи английский легко и эффективно
      </h1>
      <p className="text-lg text-[#cecece] mb-8 max-w-2xl mx-auto">
        Повторяй слова, изучай грамматику и отслеживай свой прогресс — всё в
        одном месте.
      </p>

      <div className="flex flex-col   justify-center gap-4">
        <Link
          href="/words"
          className="flex items-center justify-center gap-2 px-6 py-6 text-xl bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-7 w-7 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
            />
          </svg>
          Слова
        </Link>

        <Link
          href="/grammar"
          className="flex items-center text-xl justify-center gap-2 px-6 py-6 bg-purple-600   text-white font-medium rounded-lg hover:bg-blue-50 transition"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-7 w-7"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
            />
          </svg>
          Грамматика
        </Link>
        <Link
          href="/study"
          className="flex items-center text-xl justify-center gap-2 px-6 py-6 bg-green-500   text-white font-medium rounded-lg hover:bg-green-600 transition"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-7 w-7"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
            />
          </svg>
          Выучить
        </Link>
      </div>
    </div>
  );
};

export default Hero;
