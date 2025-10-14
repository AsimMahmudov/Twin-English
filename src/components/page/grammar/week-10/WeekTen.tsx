"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function WeekTen() {
	const [activeDay, setActiveDay] = useState<number | null>(1);

	const days = [
		{
			day: "День 1",
			title: "Passive Voice — общие правила",
			content: (
				<>
					<p>
						📌 Passive Voice используется, когда важно действие, а не кто его выполняет.  
						Структура: <strong>be + V3 (Past Participle)</strong>
					</p>
					<p>📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>The book is read by students. — Книгу читают студенты.</li>
						<li>The house was built in 2000. — Дом был построен в 2000 году.</li>
						<li>The letter will be sent tomorrow. — Письмо будет отправлено завтра.</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 5 предложений в пассиве о вещах вокруг тебя.
					</p>
				</>
			),
		},
		{
			day: "День 2",
			title: "Passive Voice в разных временах — Present Simple / Past Simple",
			content: (
				<>
					<p>📌 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>Present Simple: The homework is done by me. — Домашка сделана мной.</li>
						<li>Past Simple: The cake was baked by my mom. — Торт был испечён мамой.</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 3 предложения в Present Simple и 3 в Past Simple в пассиве.
					</p>
				</>
			),
		},
		{
			day: "День 3",
			title: "Future Simple в Passive Voice",
			content: (
				<>
					<p>📌 Структура: will + be + V3</p>
					<p>📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>The work will be finished tomorrow. — Работа будет закончена завтра.</li>
						<li>The new project will be presented next week. — Новый проект будет представлен на следующей неделе.</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 5 предложений о будущем в пассиве.
					</p>
				</>
			),
		},
		{
			day: "День 4",
			title: "Отрицания и вопросы в Passive Voice",
			content: (
				<>
					<p>📌 Структура:</p>
					<ul className="list-disc pl-6">
						<li>Отрицание: be + not + V3 → The book is not read by him.</li>
						<li>Вопрос: be + [кто/что] + V3 → Is the homework done?</li>
					</ul>
					<p>📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>The window is not cleaned. — Окно не вымыто.</li>
						<li>Was the cake baked by your mom? — Торт был испечён твоей мамой?</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 3 отрицательных и 3 вопросительных предложения в пассиве.
					</p>
				</>
			),
		},
		{
			day: "День 5",
			title: "Использование ‘by’ и агент действия",
			content: (
				<>
					<p>📌 Агент (тот, кто выполняет действие) обозначается с помощью <strong>by</strong>, но часто опускается.</p>
					<p>📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>The book was written by J.K. Rowling. — Книга была написана Дж.К. Роулинг.</li>
						<li>The homework is done. — Домашка сделана (не указываем кто).</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 3 предложения с by и 3 без него.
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
						<li>Present Simple / Past Simple / Future Simple в пассиве</li>
						<li>Отрицания и вопросы</li>
						<li>Использование by</li>
					</ul>
					<p>✍️ Задание: Составь 10 новых предложений в Passive Voice разных времен.</p>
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
						<li>✅ 3 предложения в Present Simple Passive</li>
						<li>✅ 3 предложения в Past Simple Passive</li>
						<li>✅ 3 предложения в Future Simple Passive</li>
						<li>✅ 3 отрицания и 3 вопроса</li>
					</ul>
					<p>📣 Пример:</p>
					<p>
						The book is read by students. <br />
						The cake was baked by my mom. <br />
						The work will be finished tomorrow.
					</p>
				</>
			),
		},
	];

	return (
		<div className="container !py-10">
			<h1 className="text-3xl font-bold text-center mb-6 text-white">
				🗓 Week 10 — Passive Voice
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
