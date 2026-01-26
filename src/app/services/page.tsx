import { CTA, Hero, Services } from "@/components/sections";

export default function page() {
	return (
		<div className="min-h-screen">
			<Hero />
			<Services />
			<CTA />
		</div>
	);
}
