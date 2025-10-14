"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function WeekNine() {
	const [activeDay, setActiveDay] = useState<number | null>(1);

	const days = [
		{
			day: "День 1",
			title: "Zero Conditional — общие правила",
			content: (
				<>
					<p>
						📌 Zero Conditional используется для выражения общих истин и фактов.  
						Структура: <strong>If + Present Simple, Present Simple</strong>.
					</p>
					<p>📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>If you heat water, it boils. — Если нагреть воду, она закипает.</li>
						<li>If it rains, the ground gets wet. — Если идёт дождь, земля становится мокрой.</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 5 предложений с Zero Conditional о природных или общих фактах.
					</p>
				</>
			),
		},
		{
			day: "День 2",
			title: "First Conditional — вероятные события в будущем",
			content: (
				<>
					<p>
						📌 First Conditional используется для вероятных событий в будущем.  
						Структура: <strong>If + Present Simple, will + глагол</strong>.
					</p>
					<p>📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>If it rains tomorrow, I will stay at home. — Если завтра будет дождь, я останусь дома.</li>
						<li>If she studies hard, she will pass the exam. — Если она будет усердно учиться, она сдаст экзамен.</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 5 предложений о вероятных событиях завтра или на выходных.
					</p>
				</>
			),
		},
		{
			day: "День 3",
			title: "Second Conditional — нереальные ситуации в настоящем или будущем",
			content: (
				<>
					<p>
						📌 Second Conditional используется для гипотетических или нереальных ситуаций.  
						Структура: <strong>If + Past Simple, would + глагол</strong>.
					</p>
					<p>📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>If I won the lottery, I would buy a car. — Если бы я выиграл лотерею, я бы купил машину.</li>
						<li>If she were rich, she would travel the world. — Если бы она была богатой, она бы путешествовала по миру.</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 5 гипотетических предложений о себе или друзьях.
					</p>
				</>
			),
		},
		{
			day: "День 4",
			title: "Third Conditional — нереальные ситуации в прошлом",
			content: (
				<>
					<p>
						📌 Third Conditional используется для выражения нереальных событий в прошлом.  
						Структура: <strong>If + Past Perfect, would have + V3</strong>.
					</p>
					<p>📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>If I had studied harder, I would have passed the exam. — Если бы я учился усерднее, я бы сдал экзамен.</li>
						<li>If they had left earlier, they would have caught the train. — Если бы они вышли раньше, они бы успели на поезд.</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 5 предложений о прошлом, которое могло быть другим.
					</p>
				</>
			),
		},
		{
			day: "День 5",
			title: "Смешанные условные предложения",
			content: (
				<>
					<p>
						📌 Иногда в английском встречаются смешанные условные предложения, чтобы говорить о прошлом с последствиями в настоящем.
					</p>
					<p>📖 Пример:</p>
					<ul className="list-disc pl-6">
						<li>If I had studied medicine, I would be a doctor now. — Если бы я изучал медицину, сейчас я был бы врачом.</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 3 смешанных условных предложения о себе.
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
						<li>Zero, First, Second, Third Conditionals</li>
						<li>Смешанные условные предложения</li>
					</ul>
					<p>✍️ Задание: Составь 10 новых условных предложений разного типа.</p>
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
						<li>✅ 5 предложений с Zero Conditional</li>
						<li>✅ 5 предложений с First Conditional</li>
						<li>✅ 5 предложений с Second Conditional</li>
						<li>✅ 5 предложений с Third Conditional</li>
						<li>✅ 3 смешанных условных предложения</li>
					</ul>
					<p>📣 Пример:</p>
					<p>
						If it rains, I will stay home. <br />
						If I won the lottery, I would buy a car. <br />
						If I had studied harder, I would have passed the exam.
					</p>
				</>
			),
		},
	];

	return (
		<div className="container !py-10">
			<h1 className="text-3xl font-bold text-center mb-6 text-white">
				🗓 Week 9 — Conditionals (If-clauses)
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
