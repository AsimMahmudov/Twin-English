"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function WeekEleven() {
  const [activeDay, setActiveDay] = useState<number | null>(1);

  const days = [
    {
      day: "День 1",
      title: "Reported Speech — общие правила",
      content: (
        <>
          <p>
            📌 Косвенная речь (Reported Speech) используется, чтобы пересказать чужие слова.  
            Прямая речь → Косвенная речь:
          </p>
          <ul className="list-disc pl-6">
            <li>{`Прямая: "I am happy," she said.`}</li>
            <li>{`Косвенная: She said (that) she was happy.`}</li>
          </ul>
          <p>✍️ Задание: Перепиши 5 простых предложений в косвенную речь.</p>
        </>
      ),
    },
    {
      day: "День 2",
      title: "Изменение времени глаголов",
      content: (
        <>
          <p>📌 Если глагол в главном предложении в прошедшем времени, меняются времена в косвенной речи:</p>
          <ul className="list-disc pl-6">
            <li>{`Present → Past: I am happy → She said she was happy.`}</li>
            <li>{`Present Perfect → Past Perfect: I have finished → He said he had finished.`}</li>
            <li>{`Past → Past Perfect: I went → They said they had gone.`}</li>
          </ul>
          <p>✍️ Задание: Сделай 5 примеров с изменением времени.</p>
        </>
      ),
    },
    {
      day: "День 3",
      title: "Местоимения и указатели времени",
      content: (
        <>
          <p>📌 Местоимения и указатели времени тоже меняются:</p>
          <ul className="list-disc pl-6">
            <li>I → he/she</li>
            <li>We → they</li>
            <li>Now → then</li>
            <li>Today → that day</li>
            <li>Tomorrow → the next day / the following day</li>
          </ul>
          <p>📖 Пример:</p>
          <p>
            {`Прямая: "I am tired today," he said.`} <br />
            {`Косвенная: He said he was tired that day.`}
          </p>
          <p>✍️ Задание: Перепиши 5 предложений с местоимениями и указателями времени.</p>
        </>
      ),
    },
    {
      day: "День 4",
      title: "Вопросы в косвенной речи",
      content: (
        <>
          <p>📌 Вопросы в косвенной речи начинаются с глагола say / ask + if / whether:</p>
          <ul className="list-disc pl-6">
            <li>{`Прямая: "Are you happy?" — She asked, "Are you happy?"`}</li>
            <li>{`Косвенная: She asked if I was happy.`}</li>
          </ul>
          <p>📖 Примеры:</p>
          <ul className="list-disc pl-6">
            <li>{`"Do you like pizza?" → He asked if I liked pizza.`}</li>
            <li>{`"Have you finished your homework?" → She asked if I had finished my homework.`}</li>
          </ul>
          <p>✍️ Задание: Перепиши 5 вопросов в косвенную речь.</p>
        </>
      ),
    },
    {
      day: "День 5",
      title: "Повелительное наклонение и просьбы",
      content: (
        <>
          <p>📌 Для приказов и просьб используем глаголы tell / ask + to:</p>
          <ul className="list-disc pl-6">
            <li>{`"Close the door!" → He told me to close the door.`}</li>
            <li>{`"Please help me." → She asked me to help her.`}</li>
          </ul>
          <p>✍️ Задание: Перепиши 5 предложений с приказами или просьбами.</p>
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
            <li>Прямая → косвенная речь</li>
            <li>Изменение времени</li>
            <li>Местоимения и указатели времени</li>
            <li>Вопросы и просьбы</li>
          </ul>
          <p>✍️ Задание: Сделай 10 новых предложений в косвенной речи разного типа.</p>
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
            <li>✅ 5 простых предложений</li>
            <li>✅ 5 вопросов</li>
            <li>✅ 5 приказов или просьб</li>
            <li>✅ 5 предложений с изменением времени и местоимений</li>
          </ul>
          <p>📣 Пример:</p>
          <p>
            {`"I am tired," he said → He said he was tired.`} <br />
            {`"Do you like pizza?" → He asked if I liked pizza.`} <br />
            {`"Close the window!" → He told me to close the window.`}
          </p>
        </>
      ),
    },
  ];

  return (
    <div className="container !py-10">
      <h1 className="text-3xl font-bold text-center mb-6 text-white">
        🗓 Week 11 — Reported Speech (Косвенная речь)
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
          <div className="text-gray-800 leading-relaxed space-y-2">
            {d.content}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
