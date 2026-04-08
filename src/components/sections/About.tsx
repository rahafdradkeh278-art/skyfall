import Image from "next/image";

export default function AboutSection() {
	return (
		<section className="py-10">
			{/* INTRO (text + card) */}
			<div className="padding-container py-16">
				<div className="grid gap-10 md:grid-cols-2 md:items-center">
					<div className="text-white/70 leading-relaxed text-sm md:text-base">
						<p>
							<span className="font-semibold text-white">
								Skyfall Enterprises
							</span>{" "}
							is the premier data-driven software development company. We go
							beyond traditional software solutions by integrating cutting-edge
							data tracking and analytics, transforming raw information into
							powerful, actionable insights.
						</p>

						<p className="mt-4">
							Unlike one-size-fits-all software providers, we empower businesses
							with tailored, in-depth reporting that drives smarter decisions,
							maximizes performance, and unlocks new opportunities for success.
							With Skyfall Enterprises, data isn't just numbers—it's the key to
							your competitive advantage.
						</p>
					</div>

					<div className="md:flex md:justify-end">
						<div className="gradient-box relative w-full max-w-[520px] overflow-hidden rounded-lg">
							<div className="relative aspect-square">
								<Image
									src="/assets/images/skyfallenterprises.png"
									alt="Skyfall Enterprises"
									fill
									className="object-cover opacity-90"
									priority
								/>
								<div className="absolute inset-0 bg-black/10" />
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* Divider */}
			<div className="padding-container">
				<div className="h-px w-full bg-white/10" />
			</div>

			{/* OUR STORY */}
			<div className="padding-container py-16">
				<h2 className="text-3xl font-semibold text-[var(--primary)]">
					Our Story
				</h2>

				<p className="mt-8 text-white/60 leading-relaxed text-sm md:text-base">
					Skyfall Enterprises is a data-driven software development company
					dedicated to empowering businesses with intelligent solutions. By
					seamlessly integrating software services with advanced data tracking,
					we provide in-depth, data-driven reporting that enables businesses to
					make informed and strategic decisions.
				</p>

				<p className="mt-4 text-white/60 leading-relaxed text-sm md:text-base">
					Our expertise lies in transforming raw data into actionable insights,
					helping companies optimize their operations, enhance performance, and
					drive sustainable growth. At Skyfall Enterprises, we bridge the gap
					between technology and business intelligence, ensuring that every
					decision is backed by accurate and meaningful data.
				</p>
			</div>

			{/* Divider */}
			<div className="padding-container">
				<div className="h-px w-full bg-white/10" />
			</div>

			{/* FOUNDER */}
			<div className="padding-container py-16 pb-24">
				<h2 className="text-3xl font-semibold text-[var(--primary)]">
					Founder &amp; CEO
				</h2>

				{/* Outer box */}
				<div className="mt-12 border border-white/10">
					<div className="grid grid-cols-1 md:grid-cols-[1.6fr_1fr]">
						{/* LEFT TEXT BOX */}
						<div className="border-white/10 md:border-r p-10 md:p-12 flex flex-col min-h-[640px]">
							<h3 className="text-2xl font-semibold text-white">
								Ahmad Al Njada
							</h3>

							{/* line under name */}
							<div className="mt-6 h-px w-full bg-white/10" />

							<div className="mt-8 space-y-6 text-white/60 leading-relaxed text-sm md:text-base">
								<p>
									With a bachelor's in Computer Science, and experience in
									Business Intelligence. Ahmad Founded Skyfall Enterprises to
									empower businesses and implement software needs through
									data-driven approach.
								</p>

								<p>
									And a part of being a tech-founder he also Co-Founded Weqayah
									(a product under the umbrella of Skyfall).
								</p>

								<p>
									Also, training people and companies is a big part of Ahmad’s
									journey to ensure that people has the knowledge needed.
								</p>
							</div>

							{/* keep empty space like design */}
							<div className="flex-1" />
						</div>

						{/* RIGHT IMAGE BOX (FILL WHOLE BOX) */}
						<div className="relative border-white/10 md:border-l overflow-hidden">
							{/* match left height */}
							<div className="relative h-[640px]">
								<Image
									src="/assets/images/founder.png"
									alt="Founder"
									fill
									className="object-cover object-center"
									priority
								/>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
