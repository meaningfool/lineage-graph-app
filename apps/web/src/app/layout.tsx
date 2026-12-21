import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../index.css";
import Providers from "@/components/providers";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

const siteUrl = "https://lineage.meaningfool.net";
const siteTitle = "Data Lineage";
const siteDescription =
	"Drop CSV files in, explore an interactive lineage graph out.";
const shareImageAlt =
	"Data Lineage interactive app showing CSV data flowing through a batch lineage graph.";

export const metadata: Metadata = {
	metadataBase: new URL(siteUrl),
	title: siteTitle,
	description: siteDescription,
	alternates: {
		canonical: "/",
	},
	openGraph: {
		type: "website",
		url: siteUrl,
		siteName: siteTitle,
		title: siteTitle,
		description: siteDescription,
		images: [
			{
				url: "/share.png",
				width: 1200,
				height: 630,
				alt: shareImageAlt,
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		site: "@nonils",
		creator: "@nonils",
		title: siteTitle,
		description: siteDescription,
		images: [
			{
				url: "/share.png",
				alt: shareImageAlt,
			},
		],
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" suppressHydrationWarning>
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased`}
			>
				<Providers>
					<div className="h-screen w-screen overflow-hidden">{children}</div>
				</Providers>
			</body>
		</html>
	);
}
