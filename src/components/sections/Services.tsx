import Image from "next/image";
import { type ServiceSubcategory, services } from "@/lib/data";
import Highlighted from "../ui/Highlighted";

function Subcategory({ subcategory }: { subcategory: ServiceSubcategory }) {
	return (
		<>
			<div className="text-lg text-muted-foreground font-medium p-6 border-y border-neutral-800 tracking-wide">
				{subcategory.name}
			</div>
			<div className="grid grid-cols-1 md:grid-cols-2">
				{subcategory.features.map((feature) => (
					<div
						className="border-b md:border-b-0 border-r border-foreground p-8 space-y-4"
						key={feature.name}
					>
						<div className="w-full max-w-md aspect-[698/423] relative border border-lime-400 bg-lime-400/5 p-2">
							<Image
								src={feature.icon}
								alt="project image"
								fill
								className="object-contain"
							/>
						</div>

						<p className="font-barlow max-w-60">{feature.name}</p>
					</div>
				))}
			</div>
		</>
	);
}

export default function Services() {
	return (
		<section className="bg-black text-white">
			{services.map((c) => (
				<div key={c.name}>
					<section className="px-8 md:px-16 py-12 border-t border-neutral-800 space-y-4">
						<div className="space-y-4">
							<h2 className="text-4xl font-semibold">{c.name}</h2>
							<p className="text-muted-foreground text-base max-w-5xl font-barlow">
								{c.summary}
							</p>
						</div>
						<Highlighted>{c.tagline}</Highlighted>
					</section>
					{c.subcategories.map((subcategory) => (
						<Subcategory key={subcategory.name} subcategory={subcategory} />
					))}
				</div>
			))}
		</section>
	);
}
