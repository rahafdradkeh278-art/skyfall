import { CTA, Hero } from "@/components/sections";
import WorkSection from "@/components/sections/work";

export default function Page() {
	return (
		<div className="min-h-screen">
			<Hero />
			<WorkSection />
			<CTA />
		</div>
	);
}
