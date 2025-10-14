"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function WeekSeven() {
	const [activeDay, setActiveDay] = useState<number | null>(1);

	const days = [
		{
			day: "День 1",
			title: "Future Simple — общие правила",
			content: (
				<>
					<p>
						📌 <strong>Future Simple (Will)</strong> используется для прогнозов, обещаний и спонтанных решений.
					</p>
					<p>👉 Структура:</p>
					<ul className="list-disc pl-6">
						<li>[Кто] + will + [глагол] + [дополнение]</li>
					</ul>
					<p>📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>I will call you tomorrow. — Я позвоню тебе завтра.</li>
						<li>She will help you with homework. — Она поможет тебе с домашкой.</li>
						<li>They will travel next week. — Они будут путешествовать на следующей неделе.</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 5 предложений о своих планах на завтра.
					</p>
				</>
			),
		},
		{
			day: "День 2",
			title: "Отрицания и вопросы с Will",
			content: (
				<>
					<p>📌 Отрицания и вопросы строятся просто:</p>
					<ul className="list-disc pl-6">
						<li>Отрицание: will not = won’t</li>
						<li>Вопрос: Will + [кто] + [глагол] + [остальное]?</li>
					</ul>
					<p>📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>I won’t forget your birthday. — Я не забуду твой день рождения.</li>
						<li>Will she come to the party? — Она придёт на вечеринку?</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 3 отрицательных и 3 вопросительных предложения.
					</p>
				</>
			),
		},
		{
			day: "День 3",
			title: "Be going to — планы и намерения",
			content: (
				<>
					<p>📌 Для планов и намерений используется <strong>be going to</strong>:</p>
					<p>👉 Структура:</p>
					<ul className="list-disc pl-6">
						<li>[Кто] + am/is/are + going to + [глагол] + [дополнение]</li>
					</ul>
					<p>📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>I am going to study tonight. — Я собираюсь учиться сегодня вечером.</li>
						<li>She is going to visit her friend. — Она собирается навестить подругу.</li>
						<li>They are going to play football tomorrow. — Они собираются играть в футбол завтра.</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 5 предложений о своих планах на выходные.
					</p>
				</>
			),
		},
		{
			day: "День 4",
			title: "Отрицания и вопросы с Be going to",
			content: (
				<>
					<p>📌 Структура отрицаний и вопросов:</p>
					<ul className="list-disc pl-6">
						<li>Отрицание: am/is/are not going to + глагол</li>
						<li>Вопрос: Am/Is/Are + [кто] + going to + глагол + остальное?</li>
					</ul>
					<p>📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>I am not going to eat now. — Я не собираюсь есть сейчас.</li>
						<li>Is she going to come tomorrow? — Она собирается прийти завтра?</li>
						<li>Are they going to watch a movie? — Они собираются смотреть фильм?</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 3 отрицательных и 3 вопросительных предложения.
					</p>
				</>
			),
		},
		{
			day: "День 5",
			title: "Слова-маркеры времени для Future",
			content: (
				<>
					<p>📌 Эти слова помогают понять, что действие относится к будущему:</p>
					<ul className="list-disc pl-6">
						<li>tomorrow — завтра</li>
						<li>next week — на следующей неделе</li>
						<li>in 2026 — в 2026 году</li>
						<li>soon — скоро</li>
						<li>later — позже</li>
					</ul>
					<p>📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>I will call you tomorrow. — Я позвоню тебе завтра.</li>
						<li>She is going to travel next week. — Она собирается путешествовать на следующей неделе.</li>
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
						<li>Утвердительные предложения с Will и Be going to</li>
						<li>Отрицания и вопросы</li>
						<li>Слова-маркеры времени</li>
					</ul>
					<p>✍️ Задание: Составь 10 новых предложений о своих будущих планах.</p>
				</>
			),
		},
		{
			day: "День 7",
			title: "Проверка и закрепление",
			content: (
				<>
					<p>🧠 Проверяем, насколько хорошо освоил Future Simple и Be going to:</p>
					<ul className="list-disc pl-6">
						<li>✅ 5 утверждений</li>
						<li>❌ 5 отрицаний</li>
						<li>❓ 5 вопросов и ответов</li>
					</ul>
					<p>📣 Пример:</p>
					<p>
						I will call you tomorrow. <br />
						She isn’t going to eat now. <br />
						Are they going to watch a movie?
					</p>
				</>
			),
		},
	];

	return (
		<div className="container !py-10">
			<h1 className="text-3xl font-bold text-center mb-6 text-white">
				🗓 Week 7 — Future Simple / Be going to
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
