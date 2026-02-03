import type { Metadata } from "next";
import "./globals.css";
import { Barlow, Playfair_Display } from "next/font/google";
import { Footer, Header } from "@/components/layout";

const playFair = Playfair_Display({
	subsets: ["latin"],
});

const barlow = Barlow({
	weight: ["400", "500", "600", "700"],
	variable: "--font-barlow",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "Skyfall Enterprise",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body className={`relative ${playFair.className} ${barlow.variable}`}>
				<Header />
				<div className="padding-container pt-24">
					<main className="border-t-0 border border-foreground">
						{children}
					</main>
				</div>
				<Footer />
			</body>
		</html>
	);
}
