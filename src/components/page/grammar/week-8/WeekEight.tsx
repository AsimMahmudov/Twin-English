"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function WeekEight() {
	const [activeDay, setActiveDay] = useState<number | null>(1);

	const days = [
		{
			day: "День 1",
			title: "Модальные глаголы — общие правила",
			content: (
				<>
					<p>
						📌 Модальные глаголы выражают возможность, способность, необходимость, разрешение или совет.  
						Основные: <strong>can, could, must, should</strong>.
					</p>
					<p>📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>I can swim. — Я умею плавать.</li>
						<li>You must study hard. — Ты должен учиться усердно.</li>
						<li>She should rest. — Ей следует отдохнуть.</li>
						<li>Could you help me? — Могли бы вы мне помочь?</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 5 предложений с модальными глаголами о себе и друзьях.
					</p>
				</>
			),
		},
		{
			day: "День 2",
			title: "Can / Could — возможность и способность",
			content: (
				<>
					<p>📌 Can — умение или возможность сейчас, Could — прошлое или вежливая просьба.</p>
					<p>📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>I can speak English. — Я умею говорить по-английски.</li>
						<li>She could swim when she was 5. — Она умела плавать в 5 лет.</li>
						<li>Could you open the window, please? — Могли бы вы открыть окно?</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 4 предложения с can и 2 с could.
					</p>
				</>
			),
		},
		{
			day: "День 3",
			title: "Must — обязанность и необходимость",
			content: (
				<>
					<p>📌 Must выражает строгую обязанность или необходимость.</p>
					<p>📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>You must wear a helmet. — Ты должен носить шлем.</li>
						<li>We must be on time. — Мы должны быть вовремя.</li>
						<li>She must study for the exam. — Она обязана готовиться к экзамену.</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 5 предложений о правилах или обязанностях.
					</p>
				</>
			),
		},
		{
			day: "День 4",
			title: "Should — совет и рекомендация",
			content: (
				<>
					<p>📌 Should выражает совет или рекомендацию.</p>
					<p>📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>You should drink more water. — Тебе следует пить больше воды.</li>
						<li>He should rest after work. — Ему следует отдыхать после работы.</li>
						<li>We should be careful. — Нам следует быть осторожными.</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 5 предложений с советами для друзей или себя.
					</p>
				</>
			),
		},
		{
			day: "День 5",
			title: "Вопросы и отрицания с модальными глаголами",
			content: (
				<>
					<p>📌 Вопросы и отрицания строятся просто:</p>
					<ul className="list-disc pl-6">
						<li>Вопрос: Modal + [кто] + [глагол] + остальное? (Can you swim?)</li>
						<li>Отрицание: Modal + not + [глагол] (You should not eat too much)</li>
					</ul>
					<p>📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>Can she play tennis? — Она умеет играть в теннис?</li>
						<li>You must not smoke here. — Здесь нельзя курить.</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 3 вопроса и 3 отрицания с модальными глаголами.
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
						<li>Can / Could — возможность и способность</li>
						<li>Must — обязанность</li>
						<li>Should — совет</li>
						<li>Вопросы и отрицания</li>
					</ul>
					<p>✍️ Задание: Составь 10 новых предложений с модальными глаголами.</p>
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
						<li>✅ 5 предложений с can / could</li>
						<li>✅ 5 предложений с must / should</li>
						<li>❌ 5 отрицаний и 5 вопросов</li>
					</ul>
					<p>📣 Пример:</p>
					<p>
						I can swim. <br />
						She should study more. <br />
						You must not be late. <br />
						Could you help me?
					</p>
				</>
			),
		},
	];

	return (
		<div className="container !py-10">
			<h1 className="text-3xl font-bold text-center mb-6 text-white">
				🗓 Week 8 — Модальные глаголы (Can, Could, Must, Should)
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
