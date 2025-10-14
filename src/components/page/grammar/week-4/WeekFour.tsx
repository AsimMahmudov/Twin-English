"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function WeekFour() {
  const [activeDay, setActiveDay] = useState<number | null>(1);

  const days = [
    {
      day: "День 1",
      title: "Past Simple — Общее правило",
      content: (
        <>
          <p>
            📌 <strong>Past Simple</strong> — это время, которое используется
            для действий, которые произошли в прошлом.
          </p>
          <p>👉 Структура предложения:</p>
          <ul className="list-disc pl-6">
            <li>[Кто] + [глагол в Past Simple] + [дополнение]</li>
          </ul>
          <p>📖 Примеры:</p>
          <ul className="list-disc pl-6">
            <li>{`I visited my friend yesterday. — Я навестил друга вчера.`}</li>
            <li>{`She watched a movie last night. — Она смотрела фильм вчера вечером.`}</li>
            <li>{`They went to Bishkek last week. — Они ездили в Бишкек на прошлой неделе.`}</li>
          </ul>
          <p className="mt-2">
            ✍️ Задание: Напиши 5 предложений о том, что ты сделал вчера или на прошлой неделе.
          </p>
        </>
      ),
    },
    {
      day: "День 2",
      title: "Правильные и неправильные глаголы",
      content: (
        <>
          <p>📌 В Past Simple глаголы бывают:</p>
          <ul className="list-disc pl-6">
            <li>Правильные → добавляем -ed: work → worked</li>
            <li>Неправильные → меняется форма: go → went, eat → ate</li>
          </ul>
          <p>📖 Примеры:</p>
          <ul className="list-disc pl-6">
            <li>{`He worked yesterday. — Он работал вчера.`}</li>
            <li>{`We ate pizza last night. — Мы ели пиццу вчера вечером.`}</li>
          </ul>
          <p className="mt-2">
            ✍️ Задание: Напиши 6 предложений, используя правильные и неправильные глаголы.
          </p>
        </>
      ),
    },
    {
      day: "День 3",
      title: "Отрицания в Past Simple",
      content: (
        <>
          <p>
            📌 Чтобы сказать «не», используем <strong>did not</strong> (didn&apos;t) + глагол в начальной форме.
          </p>
          <ul className="list-disc pl-6">
            <li>{`I didn’t go to school yesterday. — Я не ходил в школу вчера.`}</li>
            <li>{`She didn’t watch TV last night. — Она не смотрела телевизор вчера вечером.`}</li>
            <li>{`They didn’t eat pizza. — Они не ели пиццу.`}</li>
          </ul>
          <p className="mt-2">✍️ Задание: Напиши 6 отрицательных предложений о прошлом.</p>
        </>
      ),
    },
    {
      day: "День 4",
      title: "Вопросы в Past Simple",
      content: (
        <>
          <p>
            📌 Для вопроса используем <strong>Did</strong> + подлежащее + глагол в начальной форме:
          </p>
          <p>👉 Did + [кто] + [глагол] + [остальное]?</p>
          <p>📖 Примеры:</p>
          <ul className="list-disc pl-6">
            <li>{`Did you visit your friend yesterday? — Ты навестил друга вчера?`}</li>
            <li>{`Did she watch TV last night? — Она смотрела телевизор вчера вечером?`}</li>
            <li>{`Did they go to Bishkek last week? — Они ездили в Бишкек на прошлой неделе?`}</li>
          </ul>
          <p className="mt-2">
            ✍️ Задание: Напиши 5 вопросов и 5 ответов о прошлом.
            <br />
            Пример: <em>{`Did he eat pizza? — Yes, he did.`}</em>
          </p>
        </>
      ),
    },
    {
      day: "День 5",
      title: "Слова-маркеры времени (yesterday / last week / in 2010)",
      content: (
        <>
          <p>📌 Эти слова помогают понять, что действие произошло в прошлом:</p>
          <ul className="list-disc pl-6">
            <li>yesterday — вчера</li>
            <li>last week — на прошлой неделе</li>
            <li>last year — в прошлом году</li>
            <li>in 2010 — в 2010 году</li>
          </ul>
          <p>📖 Примеры:</p>
          <ul className="list-disc pl-6">
            <li>{`I visited my friend yesterday. — Я навестил друга вчера.`}</li>
            <li>{`She watched TV last night. — Она смотрела телевизор вчера вечером.`}</li>
          </ul>
          <p className="mt-2">✍️ Задание: Напиши по 1 предложению с каждым словом-маркером.</p>
        </>
      ),
    },
    {
      day: "День 6",
      title: "Повторение всей недели",
      content: (
        <>
          <p>📌 Сегодня повторяем всё выученное на прошлых днях.</p>
          <p>✍️ Задание:</p>
          <ul className="list-disc pl-6">
            <li>Составь 10 предложений с утверждением Past Simple.</li>
            <li>Составь 5 отрицательных предложений.</li>
            <li>Составь 5 вопросов и ответов.</li>
            <li>Используй слова-маркеры времени.</li>
          </ul>
        </>
      ),
    },
    {
      day: "День 7",
      title: "Проверка и закрепление",
      content: (
        <>
          <p>🧠 Проверяешь, насколько хорошо освоил Past Simple.</p>
          <p>📋 Тест:</p>
          <ul className="list-disc pl-6">
            <li>✅ 5 утверждений</li>
            <li>❌ 5 отрицаний</li>
            <li>❓ 5 вопросов</li>
          </ul>
          <p className="mt-2">
            📣 Пример:
            <br />
            {`I visited my friend yesterday.`} <br />
            {`She didn’t watch TV last night.`} <br />
            {`Did they go to Bishkek last week?`}
          </p>
        </>
      ),
    },
  ];

  return (
    <div className="container !py-10">
      <h1 className="text-3xl font-bold text-center mb-6 text-white">🗓 Неделя 4 — Past Simple</h1>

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
          animate={activeDay === index + 1 ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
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
