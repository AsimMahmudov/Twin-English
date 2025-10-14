import Link from "next/link";
import React from "react";

const Header = () => {
	return (
		<header className="bg-[#191a25]   top-0 left-0 w-full z-50 border-b border-b-[#424242] py-3">
			<div className="container flex justify-between items-center">
				{/* Логотип */}
				<Link href={"/"}>
					<h1 className="text-white md:text-[24px] text-[22px] font-bold cursor-pointer">
						Twin<span className="text-blue-500">English</span>
					</h1>
				</Link>

				{/* Навигация */}
				<nav className="flex items-center gap-6">
					<Link href="/grammar" className="text-white   transition font-medium">
						Грамматика
					</Link>
					<Link href="/words" className="text-white   transition font-medium">
						Слова
					</Link>

					{/* Кнопка Telegram */}
				</nav>
			</div>
		</header>
	);
};

export default Header;
