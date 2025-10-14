"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function WeekOne() {
	const [activeDay, setActiveDay] = useState<number | null>(1);

	const days = [
		{
			day: "День 1",
			title: "Порядок слов в английском предложении (Word Order)",
			content: (
				<>
					<p>
						📌 В английском языке очень строгий порядок слов:
						<strong>
							{" "}
							[Кто / Что] + [Действие] + [Дополнение / где / когда]
						</strong>
					</p>
					<p>📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>I drink water. — Я пью воду.</li>
						<li>She plays football. — Она играет в футбол.</li>
						<li>We live in Bishkek. — Мы живём в Бишкеке.</li>
						<li>They work every day. — Они работают каждый день.</li>
					</ul>
					<p className="mt-2">
						🧠 В русском можно сказать «Воду я пью», но в английском — только:
						✅ I drink water ❌ Water I drink.
					</p>
					<p className="mt-2">
						✍️ <strong>Задание:</strong> Напиши 5 предложений про себя. Пример:{" "}
						<em>I study English. I drink coffee in the morning.</em>
						<br />
						Прочитай их вслух 3 раза утром, днём и вечером.
					</p>
				</>
			),
		},
		{
			day: "День 2",
			title: "Глагол “to be” (am / is / are)",
			content: (
				<>
					<p>
						📌 В английском нет «есть» как в русском. Используется глагол to be.
					</p>
					<table className="border mt-2">
						<thead>
							<tr>
								<th className="border p-2">Лицо</th>
								<th className="border p-2">Форма to be</th>
							</tr>
						</thead>
						<tbody>
							<tr>
								<td className="border p-2">I</td>
								<td className="border p-2">am</td>
							</tr>
							<tr>
								<td className="border p-2">You / We / They</td>
								<td className="border p-2">are</td>
							</tr>
							<tr>
								<td className="border p-2">He / She / It</td>
								<td className="border p-2">is</td>
							</tr>
						</tbody>
					</table>
					<p className="mt-2">📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>I am happy. — Я счастлив.</li>
						<li>You are smart. — Ты умный.</li>
						<li>She is a student. — Она студентка.</li>
						<li>We are friends. — Мы друзья.</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 6 предложений про себя, друзей или семью.
						Произнеси их вслух 3 раза утром, днём и вечером.
					</p>
				</>
			),
		},
		{
			day: "День 3",
			title: "Отрицание с “to be” (isn’t / aren’t)",
			content: (
				<>
					<p>
						📌 Чтобы сказать «не», нужно добавить <strong>not</strong> после to
						be:
					</p>
					<ul className="list-disc pl-6">
						<li>am not</li>
						<li>is not = isn’t</li>
						<li>are not = aren’t</li>
					</ul>
					<p className="mt-2">📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>I am not tired. — Я не устал.</li>
						<li>She isn’t a teacher. — Она не учитель.</li>
						<li>They aren’t ready. — Они не готовы.</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 6 отрицательных предложений про себя или друзей.
						Проговори их вслух.
					</p>
				</>
			),
		},
		{
			day: "День 4",
			title: "Вопросы с “to be”",
			content: (
				<>
					<p>
						📌 Чтобы задать вопрос с to be, меняем местами to be и подлежащее:
						👉 [to be] + [кто / что] + остальное
					</p>
					<p>📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>Are you happy? — Ты счастлив?</li>
						<li>Is she here? — Она здесь?</li>
						<li>Are they your friends? — Это твои друзья?</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши 5 вопросов и 5 ответов. Пример: — Are you tired?
						— No, I’m not. Произнеси вслух 3 раза.
					</p>
				</>
			),
		},
		{
			day: "День 5",
			title: "Личные местоимения",
			content: (
				<>
					<p>📌 Очень важно не путать местоимения:</p>
					<table className="border mt-2">
						<thead>
							<tr>
								<th className="border p-2">Я</th>
								<th className="border p-2">Ты</th>
								<th className="border p-2">Он</th>
								<th className="border p-2">Она</th>
								<th className="border p-2">Оно</th>
								<th className="border p-2">Мы</th>
								<th className="border p-2">Они</th>
							</tr>
						</thead>
						<tbody>
							<tr>
								<td className="border p-2">I</td>
								<td className="border p-2">You</td>
								<td className="border p-2">He</td>
								<td className="border p-2">She</td>
								<td className="border p-2">It</td>
								<td className="border p-2">We</td>
								<td className="border p-2">They</td>
							</tr>
						</tbody>
					</table>
					<p className="mt-2">📖 Примеры:</p>
					<ul className="list-disc pl-6">
						<li>I like tea. — Мне нравится чай.</li>
						<li>He is strong. — Он сильный.</li>
						<li>It is cold. — Холодно.</li>
						<li>We are at home. — Мы дома.</li>
					</ul>
					<p className="mt-2">
						✍️ Задание: Напиши по 1 предложению с каждым местоимением.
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
					<p className="mt-2">
						✍️ Задание: Повтори все правила за дни 1–5. Придумай 10 новых
						предложений, используя:
					</p>
					<ul className="list-disc pl-6">
						<li>to be (утвердительные, отрицательные и вопросы)</li>
						<li>правильный порядок слов</li>
						<li>местоимения</li>
					</ul>
				</>
			),
		},
		{
			day: "День 7",
			title: "Проверка и закрепление",
			content: (
				<>
					<p>🧠 Сегодня ты проверяешь, что действительно понял.</p>
					<p>📋 Тест:</p>
					<ul className="list-disc pl-6">
						<li>✅ 5 утверждений с to be</li>
						<li>❌ 5 отрицаний</li>
						<li>❓ 5 вопросов</li>
					</ul>
					<p className="mt-2">
						📣 Пример:
						<br />
						I am happy. <br />
						She isn’t here. <br />
						Are they friends?
					</p>
				</>
			),
		},
	];

	return (
		<div className="max-w-3xl mx-auto p-6">
			<h1 className="text-3xl font-bold text-center mb-6 text-white">
				🗓 Неделя 1 — Основа английской грамматики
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
