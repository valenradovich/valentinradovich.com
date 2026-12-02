import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { Layout } from "@/components/layout";
import { person, site, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
	alternates: { canonical: site.url },
	openGraph: {
		type: "profile",
		url: site.url,
		title: site.title,
		description: site.description,
		siteName: site.name,
		locale: "en_US",
	},
};

export default function Home() {
	return (
		<Layout>
			<JsonLd data={{
				"@context": "https://schema.org",
				"@graph": [
					{
						"@type": "WebSite",
						"@id": siteUrl("/#website"),
						url: site.url,
						name: site.name,
						publisher: { "@id": person["@id"] },
					},
					{
						"@type": "ProfilePage",
						url: site.url,
						name: site.title,
						description: site.description,
						isPartOf: { "@id": siteUrl("/#website") },
						mainEntity: {
							...person,
							jobTitle: site.jobTitle,
							sameAs: Object.values(site.profiles),
						},
					},
				],
			}} />
			<header className="mb-6 text-center">
				<h1 className="text-6xl font-normal leading-tight">
					{site.name}
				</h1>
			</header>
			<div className="text-left">
				<p className="mb-4 text-[17px] leading-[1.6]">
					relentless. lean. obsessive.
				</p>
				<p className="mb-4 text-[17px] leading-[1.6]">
					software engineer driven by craft, simplicity, speed, and user experience - making{" "}
					<Link
						href="https://melian.com"
						target="_blank"
						rel="noopener noreferrer"
						className="underline hover:no-underline"
					>
						something wonderful
					</Link>
					.
				</p>
				<p className="mb-4 text-[17px] leading-[1.6]">
					from argentina, living in san francisco.
				</p>
				<div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[17px] leading-[1.6] opacity-70">
					<Link
						href="mailto:hi@valentinradovich.com"
						target="_blank"
						rel="noopener noreferrer"
						className="underline hover:no-underline"
					>
						email
					</Link>
					<Link href="/posts" className="underline hover:no-underline">
						posts
					</Link>
					<Link
						href={site.profiles.x}
						target="_blank"
						rel="noopener noreferrer"
						className="underline hover:no-underline"
					>
						x
					</Link>
					<Link
						href={site.profiles.github}
						target="_blank"
						rel="noopener noreferrer"
						className="underline hover:no-underline"
					>
						github
					</Link>
					<Link
						href="https://melian.com"
						target="_blank"
						rel="noopener noreferrer"
						className="underline hover:no-underline"
					>
						melian
					</Link>
				</div>
			</div>
		</Layout>
	);
}
