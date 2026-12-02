import type React from "react";
import type { Metadata } from "next";
import "@/app/globals.css";
import { site } from "@/lib/site";
import { Analytics } from "@vercel/analytics/react";
import { Instrument_Serif } from "next/font/google";

const instrumentSerif = Instrument_Serif({
	weight: "400",
	subsets: ["latin"],
	variable: "--font-instrument-serif",
});

export const metadata: Metadata = {
	title: site.name,
	description: site.description,
	metadataBase: new URL(site.url),
	icons: {
		icon: "/icon-vr.png",
	},
	twitter: {
		card: "summary_large_image",
		title: site.name,
		description: site.socialDescription,
	},
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en" className="bg-background" suppressHydrationWarning>
			<body className={`${instrumentSerif.variable} min-h-screen font-thinking-serif`}>
				{children}
				<Analytics />
			</body>
		</html>
	);
}
