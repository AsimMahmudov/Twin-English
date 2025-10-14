"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function WeekTwelve() {
  const [activeDay, setActiveDay] = useState<number | null>(1);

  const days = [
    {
      day: "День 1",
      title: "Обзор будущих форм",
      content: (
        <>
          <p>📌 В английском есть несколько способов говорить о будущем:</p>
          <ul className="list-disc pl-6">
            <li>Future Simple (will + V1)</li>
            <li>Be going to + V1</li>
            <li>Present Continuous для будущего</li>
            <li>Future Continuous (will be + V-ing)</li>
            <li>Future Perfect (will have + V3)</li>
          </ul>
          <p>✍️ Задание: Составь по 1 предложению с каждой формой.</p>
        </>
      ),
    },
    {
      day: "День 2",
      title: "Future Simple — will + V1",
      content: (
        <>
          <p>📌 Используется для спонтанных решений, обещаний, предсказаний.</p>
          <p>📖 Примеры:</p>
          <ul className="list-disc pl-6">
            <li>{`I will call you tomorrow. — Я позвоню тебе завтра.`}</li>
            <li>{`It will be sunny next week. — На следующей неделе будет солнечно.`}</li>
          </ul>
          <p>✍️ Задание: Напиши 5 предложений в Future Simple.</p>
        </>
      ),
    },
    {
      day: "День 3",
      title: "Be going to + V1",
      content: (
        <>
          <p>📌 Используется для планов, намерений и предсказаний на основе фактов.</p>
          <p>📖 Примеры:</p>
          <ul className="list-disc pl-6">
            <li>{`I am going to study English tonight. — Я собираюсь учить английский сегодня вечером.`}</li>
            <li>{`Look at the clouds! It is going to rain. — Смотри на облака! Будет дождь.`}</li>
          </ul>
          <p>✍️ Задание: Напиши 5 предложений о своих планах с going to.</p>
        </>
      ),
    },
    {
      day: "День 4",
      title: "Present Continuous для будущего",
      content: (
        <>
          <p>📌 Используется для договорённостей или запланированных действий в ближайшем будущем.</p>
          <p>📖 Примеры:</p>
          <ul className="list-disc pl-6">
            <li>{`I am meeting my friend tomorrow. — Я встречаюсь с другом завтра.`}</li>
            <li>{`We are leaving at 7 o'clock. — Мы выходим в 7 часов.`}</li>
          </ul>
          <p>✍️ Задание: Напиши 5 предложений о ближайших планах с Present Continuous.</p>
        </>
      ),
    },
    {
      day: "День 5",
      title: "Future Continuous и Future Perfect",
      content: (
        <>
          <p>📌 Future Continuous — действия, которые будут происходить в определённое время в будущем.</p>
          <ul className="list-disc pl-6">
            <li>{`I will be studying at 8 p.m. — В 8 вечера я буду учиться.`}</li>
          </ul>
          <p>📌 Future Perfect — действия, которые завершатся к определённому моменту в будущем.</p>
          <ul className="list-disc pl-6">
            <li>{`By next year, I will have graduated. — К следующему году я закончу учёбу.`}</li>
          </ul>
          <p>✍️ Задание: Напиши 3 предложения в Future Continuous и 3 в Future Perfect.</p>
        </>
      ),
    },
    {
      day: "День 6",
      title: "Повторение всей недели",
      content: (
        <>
          <p>📌 Сегодня повторяем всё выученное:</p>
          <ul className="list-disc pl-6">
            <li>Future Simple</li>
            <li>Be going to</li>
            <li>Present Continuous для будущего</li>
            <li>Future Continuous</li>
            <li>Future Perfect</li>
          </ul>
          <p>✍️ Задание: Составь 10 новых предложений с разными будущими формами.</p>
        </>
      ),
    },
    {
      day: "День 7",
      title: "Проверка и закрепление",
      content: (
        <>
          <p>🧠 Проверяем себя:</p>
          <ul className="list-disc pl-6">
            <li>✅ 3 предложения в Future Simple</li>
            <li>✅ 3 предложения с going to</li>
            <li>✅ 2 предложения с Present Continuous</li>
            <li>✅ 1 предложение в Future Continuous</li>
            <li>✅ 1 предложение в Future Perfect</li>
          </ul>
          <p>📣 Пример:</p>
          <p>
            {`I will call you tomorrow.`} <br />
            {`I am going to visit my friend.`} <br />
            {`We are meeting at 6 p.m.`} <br />
            {`At 8 p.m., I will be studying.`} <br />
            {`By next month, I will have finished the course.`}
          </p>
        </>
      ),
    },
  ];

  return (
    <div className="container !py-10">
      <h1 className="text-3xl font-bold text-center mb-6 text-white">
        🗓 Week 12 — Future Forms (Будущие времена)
      </h1>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
        {days.map((d, index) => (
          <button
            key={index}
            onClick={() => setActiveDay(index + 1)}
            className={`p-2 rounded-lg text-sm font-medium transition ${
              activeDay === index + 1
                ? "bg-blue-600 text-white"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
          >
            {d.day}
          </button>
        ))}
      </div>

      {days.map((d, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 10 }}
          animate={
            activeDay === index + 1 ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }
          }
          transition={{ duration: 0.3 }}
          className={`${activeDay === index + 1 ? "block" : "hidden"} bg-white p-6 rounded-xl shadow`}
        >
          <h2 className="text-2xl font-semibold mb-4">{d.title}</h2>
          <div className="text-gray-800 leading-relaxed space-y-2">{d.content}</div>
        </motion.div>
      ))}
    </div>
  );
}
