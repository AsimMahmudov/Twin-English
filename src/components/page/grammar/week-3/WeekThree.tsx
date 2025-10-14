"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function WeekThree() {
	const [activeDay, setActiveDay] = useState<number | null>(1);

	const days = [
		{
			day: "День 1",
			title: "Present Continuous — Общее правило",
			content: (
				<>
					<p>
						📌 <strong>Present Continuous</strong> — это время, которое
						используют для действий, происходящих прямо сейчас или в ближайшем
						будущем.
					</p>
					<p>👉 Структура предложения:</p>
					<ul className="list-disc pl-6">
						<li>[Кто] + [am/is/are] + [глагол+ing] + [дополнение]</li>
					</ul>
					<p>📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>I am reading a book. — Я читаю книгу (сейчас).</li>
						<li>She is watching TV. — Она смотрит телевизор.</li>
						<li>They are playing football. — Они играют в футбол.</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 5 предложений о том, что ты делаешь прямо сейчас.
					</p>
				</>
			),
		},
		{
			day: "День 2",
			title: "Образование глаголов с -ing",
			content: (
				<>
					<p>
						📌 Чтобы образовать Present Continuous, нужно добавить{" "}
						<strong>-ing</strong> к глаголу.
					</p>
					<p>⚠️ Правила:</p>
					<ul className="list-disc pl-6">
						<li>play → playing</li>
						<li>read → reading</li>
						<li>run → running (удваиваем согласную перед -ing)</li>
						<li>make → making (не меняем гласные)</li>
					</ul>
					<p>📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>He is running in the park. — Он бегает в парке.</li>
						<li>We are making a cake. — Мы делаем торт.</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 6 предложений с разными глаголами + -ing.
					</p>
				</>
			),
		},
		{
			day: "День 3",
			title: "Отрицания в Present Continuous",
			content: (
				<>
					<p>
						📌 Чтобы сказать «не», используем <strong>not</strong> после
						am/is/are.
					</p>
					<ul className="list-disc pl-6">
						<li>I am not (I’m not)</li>
						<li>He/She/It is not (isn’t)</li>
						<li>We/You/They are not (aren’t)</li>
					</ul>
					<p>📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>I am not sleeping. — Я не сплю.</li>
						<li>She isn’t watching TV. — Она не смотрит телевизор.</li>
						<li>They aren’t playing football. — Они не играют в футбол.</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 6 отрицательных предложений с действиями прямо
						сейчас.
					</p>
				</>
			),
		},
		{
			day: "День 4",
			title: "Вопросы в Present Continuous",
			content: (
				<>
					<p>📌 Чтобы задать вопрос, меняем местами am/is/are и подлежащее:</p>
					<p>👉 [Am/Is/Are] + [кто] + [глагол+ing] + [дополнение]?</p>
					<p>📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>Am I speaking too fast? — Я говорю слишком быстро?</li>
						<li>Is he reading a book? — Он читает книгу?</li>
						<li>Are they playing football? — Они играют в футбол?</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 5 вопросов и 5 ответов.
						<br /> Пример: <em>Is she watching TV? — Yes, she is.</em>
					</p>
				</>
			),
		},
		{
			day: "День 5",
			title: "Слова-маркеры (now / at the moment / today / currently)",
			content: (
				<>
					<p>
						📌 Слова-маркеры помогают понять, что действие происходит прямо
						сейчас:
					</p>
					<ul className="list-disc pl-6">
						<li>now — сейчас</li>
						<li>at the moment — в данный момент</li>
						<li>today — сегодня</li>
						<li>currently — в настоящее время</li>
					</ul>
					<p>📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>I am reading a book now. — Я читаю книгу сейчас.</li>
						<li>
							She is studying English at the moment. — Она учит английский в
							данный момент.
						</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши по 1 предложению с каждым словом-маркером.
					</p>
				</>
			),
		},
		{
			day: "День 6",
			title: "Повторение всей недели",
			content: (
				<>
					<p>📌 Сегодня ты повторяешь всё выученное на прошлых днях.</p>
					<p>✍️ Задание:</p>
					<ul className="list-disc pl-6">
						<li>
							Составь 10 предложений с утвердительными формами Present
							Continuous.
						</li>
						<li>Составь 5 отрицательных предложений.</li>
						<li>Составь 5 вопросов и ответов.</li>
						<li>Используй слова-маркеры.</li>
					</ul>
				</>
			),
		},
		{
			day: "День 7",
			title: "Проверка и закрепление",
			content: (
				<>
					<p>🧠 Проверяешь, насколько хорошо освоил Present Continuous.</p>
					<p>📋 Тест:</p>
					<ul className="list-disc pl-6">
						<li>✅ 5 утверждений</li>
						<li>❌ 5 отрицаний</li>
						<li>❓ 5 вопросов</li>
					</ul>
					<p className="mt-2">
						📣 Пример:
						<br />
						I am drinking coffee now. <br />
						He isn’t reading a book. <br />
						Are they playing football at the moment?
					</p>
				</>
			),
		},
	];

	return (
		<div className="container !py-10">
			<h1 className="text-3xl font-bold text-center mb-6 text-white">
				🗓 Неделя 3 — Present Continuous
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
