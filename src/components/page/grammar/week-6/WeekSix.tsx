"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function WeekSix() {
	const [activeDay, setActiveDay] = useState<number | null>(1);

	const days = [
		{
			day: "День 1",
			title: "Present Perfect — Общее правило",
			content: (
				<>
					<p>
						📌 <strong>Present Perfect</strong> используется для действий, которые произошли в прошлом, но важны сейчас или имеют результат в настоящем.
					</p>
					<p>👉 Структура предложения:</p>
					<ul className="list-disc pl-6">
						<li>[Кто] + have/has + [V3 (3-я форма глагола)] + [дополнение]</li>
					</ul>
					<p>📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>I have finished my homework. — Я закончил домашнюю работу.</li>
						<li>She has visited Bishkek. — Она посетила Бишкек.</li>
						<li>They have eaten breakfast. — Они позавтракали.</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 5 предложений о том, что ты сделал за сегодня или недавно.
					</p>
				</>
			),
		},
		{
			day: "День 2",
			title: "Отрицания в Present Perfect",
			content: (
				<>
					<p>📌 Чтобы сказать «не», добавляем <strong>not</strong> после have/has:</p>
					<ul className="list-disc pl-6">
						<li>I have not (haven’t) finished my homework. — Я не закончил домашнюю работу.</li>
						<li>She hasn’t visited Bishkek. — Она не посещала Бишкек.</li>
						<li>They haven’t eaten breakfast. — Они не позавтракали.</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 6 отрицательных предложений.
					</p>
				</>
			),
		},
		{
			day: "День 3",
			title: "Вопросы в Present Perfect",
			content: (
				<>
					<p>📌 Чтобы задать вопрос, меняем have/has и подлежащее:</p>
					<p>👉 Have/Has + [кто] + [V3] + [остальное]?</p>
					<ul className="list-disc pl-6">
						<li>Have you finished your homework? — Ты закончил домашнюю работу?</li>
						<li>Has she visited Bishkek? — Она посетила Бишкек?</li>
						<li>Have they eaten breakfast? — Они позавтракали?</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 5 вопросов и 5 ответов.
					</p>
				</>
			),
		},
		{
			day: "День 4",
			title: "Слова-маркеры времени",
			content: (
				<>
					<p>📌 Эти слова помогают понять, что действие связано с настоящим:</p>
					<ul className="list-disc pl-6">
						<li>already — уже</li>
						<li>yet — ещё (в отрицаниях и вопросах)</li>
						<li>just — только что</li>
						<li>ever — когда-либо</li>
						<li>never — никогда</li>
					</ul>
					<p>📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>I have already finished my homework. — Я уже закончил домашку.</li>
						<li>Have you ever been to Bishkek? — Ты когда-либо был в Бишкеке?</li>
						<li>She has just arrived. — Она только что пришла.</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши по 1 предложению с каждым словом-маркером.
					</p>
				</>
			),
		},
		{
			day: "День 5",
			title: "Употребление Present Perfect",
			content: (
				<>
					<p>📌 Используется для:</p>
					<ul className="list-disc pl-6">
						<li>Действий, которые завершились, но важны сейчас</li>
						<li>Опыт в жизни</li>
						<li>Недавние события</li>
					</ul>
					<p>📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>I have seen this movie before. — Я видел этот фильм раньше.</li>
						<li>She has traveled to many countries. — Она путешествовала по многим странам.</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 5 предложений о своём опыте или достижениях.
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
						<li>Утвердительные предложения Present Perfect</li>
						<li>Отрицания и вопросы</li>
						<li>Слова-маркеры времени</li>
						<li>Употребление для опыта и результатов</li>
					</ul>
					<p>✍️ Задание: Составь 10 новых предложений о действиях в твоей жизни.</p>
				</>
			),
		},
		{
			day: "День 7",
			title: "Проверка и закрепление",
			content: (
				<>
					<p>🧠 Проверяем, насколько хорошо освоил Present Perfect:</p>
					<ul className="list-disc pl-6">
						<li>✅ 5 утверждений</li>
						<li>❌ 5 отрицаний</li>
						<li>❓ 5 вопросов и ответов</li>
					</ul>
					<p>📣 Пример:</p>
					<p>
						I have already finished my homework. <br />
						She hasn’t traveled to Japan. <br />
						Have you ever visited Bishkek?
					</p>
				</>
			),
		},
	];

	return (
		<div className="container !py-10">
			<h1 className="text-3xl font-bold text-center mb-6 text-white">
				🗓 Week 6 — Present Perfect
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
