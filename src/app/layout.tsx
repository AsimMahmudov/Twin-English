import type { Metadata } from "next";
import localFont from "next/font/local";
import "@/styles/globals.scss";
import Head from "./Head";
import LayoutPage from "@/components/layout/LayoutPage";

const geistSans = localFont({
	src: "./fonts/GeistVF.woff",
	variable: "--font-geist-sans",
	weight: "100 900",
});
const geistMono = localFont({
	src: "./fonts/GeistMonoVF.woff",
	variable: "--font-geist-mono",
	weight: "100 900",
});

export const metadata: Metadata = {
	title: "Twin-English",
	description: "Учим английский",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<Head />
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
				<LayoutPage>{children}</LayoutPage>
			</body>
		</html>
	);
}
