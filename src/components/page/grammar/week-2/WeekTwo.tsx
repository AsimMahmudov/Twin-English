"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function WeekTwo() {
	const [activeDay, setActiveDay] = useState<number | null>(1);

	const days = [
		{
			day: "День 1",
			title: "Present Simple — Общее правило",
			content: (
				<>
					<p>
						📌 <strong>Present Simple</strong> — это время, которое используют
						для:
					</p>
					<ul className="list-disc pl-6">
						<li>повседневных действий (I wake up at 7 a.m.)</li>
						<li>фактов (The sun rises in the east.)</li>
						<li>расписаний и привычек (I go to the gym on Mondays.)</li>
					</ul>
					<p className="mt-2">
						👉 Структура предложения:
						<br />
						<strong>[Кто] + [глагол (в начальной форме)] + [дополнение]</strong>
					</p>
					<p>📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>I play football. — Я играю в футбол.</li>
						<li>They eat breakfast at 8. — Они завтракают в 8.</li>
						<li>We study English. — Мы учим английский.</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 5 предложений о своих привычках.
						<br /> Пример: <em>I drink tea every morning.</em>
					</p>
				</>
			),
		},
		{
			day: "День 2",
			title: "Окончание -s для He / She / It",
			content: (
				<>
					<p>
						📌 Если подлежащее — <strong>He / She / It</strong>, к глаголу
						добавляется <strong>-s</strong>.
					</p>
					<p>📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>He plays football. — Он играет в футбол.</li>
						<li>She drinks tea. — Она пьёт чай.</li>
						<li>It rains a lot. — Часто идёт дождь.</li>
					</ul>
					<p>⚠️ Некоторые изменения:</p>
					<ul className="list-disc pl-6">
						<li>go → goes</li>
						<li>do → does</li>
						<li>watch → watches</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 6 предложений с He / She / It.
						<br /> Пример: <em>She goes to school.</em>
					</p>
				</>
			),
		},
		{
			day: "День 3",
			title: "Отрицания в Present Simple (do not / does not)",
			content: (
				<>
					<p>
						📌 Чтобы сказать «не», используем <strong>do not</strong> (don’t)
						или <strong>does not</strong> (doesn’t).
					</p>
					<ul className="list-disc pl-6">
						<li>I / You / We / They → don’t</li>
						<li>He / She / It → doesn’t</li>
					</ul>
					<p>📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>I don’t like coffee. — Мне не нравится кофе.</li>
						<li>
							She doesn’t work on Sundays. — Она не работает по воскресеньям.
						</li>
						<li>They don’t play tennis. — Они не играют в теннис.</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 6 отрицательных предложений.
						<br /> Пример: <em>He doesn’t eat meat.</em>
					</p>
				</>
			),
		},
		{
			day: "День 4",
			title: "Вопросы в Present Simple (do / does)",
			content: (
				<>
					<p>
						📌 Для вопроса ставим <strong>do</strong> или <strong>does</strong>{" "}
						в начало предложения:
					</p>
					<p>👉 [Do/Does] + [кто] + [глагол] + остальное?</p>
					<p>📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>Do you like apples? — Тебе нравятся яблоки?</li>
						<li>Does she study English? — Она учит английский?</li>
						<li>Do they work on Saturday? — Они работают в субботу?</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 5 вопросов и 5 ответов.
						<br /> Пример: <em>Does he play football? — Yes, he does.</em>
					</p>
				</>
			),
		},
		{
			day: "День 5",
			title: "Ключевые слова (Always / Usually / Often / Sometimes / Never)",
			content: (
				<>
					<p>
						📌 Эти слова показывают, <strong>как часто</strong> происходит
						действие.
					</p>
					<ul className="list-disc pl-6">
						<li>always — всегда</li>
						<li>usually — обычно</li>
						<li>often — часто</li>
						<li>sometimes — иногда</li>
						<li>never — никогда</li>
					</ul>
					<p>👉 Место в предложении: после подлежащего и перед глаголом.</p>
					<p>📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>I always drink water. — Я всегда пью воду.</li>
						<li>She usually walks to school. — Она обычно ходит в школу.</li>
						<li>They never eat fast food. — Они никогда не едят фастфуд.</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши по 1 предложению с каждым словом.
					</p>
				</>
			),
		},
		{
			day: "День 6",
			title: "Повторение всей недели",
			content: (
				<>
					<p>📌 Сегодня ты не учишь новое — только укрепляешь базу.</p>
					<p>✍️ Задание:</p>
					<ul className="list-disc pl-6">
						<li>Повтори правила с дней 1–5.</li>
						<li>
							Составь 10 предложений с утверждением, отрицанием и вопросами.
						</li>
						<li>Используй ключевые слова (always, usually, never и т.д.)</li>
					</ul>
				</>
			),
		},
		{
			day: "День 7",
			title: "Проверка и закрепление",
			content: (
				<>
					<p>
						🧠 Сегодня ты проверяешь, насколько хорошо понял Present Simple.
					</p>
					<p>📋 Тест:</p>
					<ul className="list-disc pl-6">
						<li>✅ 5 утверждений</li>
						<li>❌ 5 отрицаний</li>
						<li>❓ 5 вопросов</li>
					</ul>
					<p className="mt-2">
						📣 Пример:
						<br />
						I like music. <br />
						He doesn’t work on Sundays. <br />
						Do they live in Bishkek?
					</p>
				</>
			),
		},
	];

	return (
		<div className="container !py-10">
			<h1 className="text-3xl font-bold text-center mb-6 text-white">
				🗓 Неделя 2 — Present Simple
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
						}`}>
						{d.day}
					</button>
				))}
			</div>

			{days.map((d, index) => (
				<motion.div
					key={index}
					initial={{ opacity: 0, y: 10 }}
					animate={
						activeDay === index + 1
							? { opacity: 1, y: 0 }
							: { opacity: 0, y: 10 }
					}
					transition={{ duration: 0.3 }}
					className={`${
						activeDay === index + 1 ? "block" : "hidden"
					} bg-white p-6 rounded-xl shadow`}>
					<h2 className="text-2xl font-semibold mb-4">{d.title}</h2>
					<div className="text-gray-800 leading-relaxed space-y-2">
						{d.content}
					</div>
				</motion.div>
			))}
		</div>
	);
}
