"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function WeekFive() {
	const [activeDay, setActiveDay] = useState<number | null>(1);

	const days = [
		{
			day: "День 1",
			title: "Past Continuous — Общее правило",
			content: (
				<>
					<p>
						📌 <strong>Past Continuous</strong> описывает действия, которые происходили в определённый момент в прошлом.
					</p>
					<p>👉 Структура предложения:</p>
					<ul className="list-disc pl-6">
						<li>[Кто] + was/were + [глагол + ing] + [дополнение]</li>
					</ul>
					<p>📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>I was reading a book at 7 pm. — Я читал книгу в 7 вечера.</li>
						<li>She was watching TV yesterday evening. — Она смотрела телевизор вчера вечером.</li>
						<li>They were playing football last Saturday. — Они играли в футбол в прошлую субботу.</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 5 предложений о том, что ты делал вчера в разное время.
					</p>
				</>
			),
		},
		{
			day: "День 2",
			title: "Правильное образование глаголов с -ing",
			content: (
				<>
					<p>📌 Как образуются формы с -ing:</p>
					<ul className="list-disc pl-6">
						<li>play → playing</li>
						<li>read → reading</li>
						<li>write → writing</li>
						<li>stop → stopping (удвоение согласной перед -ing)</li>
						<li>run → running</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 6 предложений, используя глаголы с -ing.
					</p>
				</>
			),
		},
		{
			day: "День 3",
			title: "Отрицания в Past Continuous",
			content: (
				<>
					<p>📌 Чтобы сказать «не», добавляем <strong>not</strong> после was/were:</p>
					<ul className="list-disc pl-6">
						<li>I was not (wasn’t) sleeping at 8 pm. — Я не спал в 8 вечера.</li>
						<li>She wasn’t listening to music. — Она не слушала музыку.</li>
						<li>They weren’t studying yesterday. — Они не учились вчера.</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 6 отрицательных предложений о прошлом.
					</p>
				</>
			),
		},
		{
			day: "День 4",
			title: "Вопросы в Past Continuous",
			content: (
				<>
					<p>📌 Чтобы задать вопрос, меняем местами was/were и подлежащее:</p>
					<p>👉 Was/Were + [кто] + [глагол+ing] + [остальное]?</p>
					<ul className="list-disc pl-6">
						<li>Were you reading yesterday evening? — Ты читал вчера вечером?</li>
						<li>Was she cooking dinner? — Она готовила ужин?</li>
						<li>Were they playing football last weekend? — Они играли в футбол на прошлых выходных?</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 5 вопросов и 5 ответов о действиях в прошлом.
					</p>
				</>
			),
		},
		{
			day: "День 5",
			title: "Слова-маркеры времени",
			content: (
				<>
					<p>📌 Эти слова помогают понять, что действие длилось в прошлом:</p>
					<ul className="list-disc pl-6">
						<li>while — пока</li>
						<li>when — когда</li>
						<li>at 7 pm yesterday — в 7 вечера вчера</li>
						<li>last night / last week — прошлой ночью / на прошлой неделе</li>
					</ul>
					<p>📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>I was reading while she was cooking. — Я читал, пока она готовила.</li>
						<li>She was watching TV when I called her. — Она смотрела телевизор, когда я позвонил.</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 5 предложений с этими словами-маркерами.
					</p>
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
						<li>Утвердительные предложения Past Continuous</li>
						<li>Отрицания и вопросы</li>
						<li>Слова-маркеры времени</li>
					</ul>
					<p>✍️ Задание: Составь 10 новых предложений о действиях в прошлом.</p>
				</>
			),
		},
		{
			day: "День 7",
			title: "Проверка и закрепление",
			content: (
				<>
					<p>🧠 Сегодня проверяем себя:</p>
					<ul className="list-disc pl-6">
						<li>✅ 5 утверждений</li>
						<li>❌ 5 отрицаний</li>
						<li>❓ 5 вопросов и ответов</li>
					</ul>
					<p>📣 Пример:</p>
					<p>
						I was reading a book at 8 pm. <br />
						She wasn’t sleeping. <br />
						Were they playing football yesterday?
					</p>
				</>
			),
		},
	];

	return (
		<div className="container !py-10">
			<h1 className="text-3xl font-bold text-center mb-6 text-white">
				🗓 Week 5 — Past Continuous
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
					className={`${
						activeDay === index + 1 ? "block" : "hidden"
					} bg-white p-6 rounded-xl shadow`}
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
