import Image from "next/image";
import { works } from "@/lib/data";

export default function WorkSection() {
	return (
		<section className="py-24">
			<div className="container mx-auto px-4">
				{/* HEADER (like the screenshot) */}
				<div className="max-w-5xl mb-14 space-y-4">
					<h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-white">
						At Skyfall
					</h2>

					<p className="text-sm md:text-base text-neutral-400 leading-relaxed">
						We have had the privilege of working with a diverse range of clients
						and delivering exceptional digital products that drive success.
					</p>

					<div className="inline-flex items-center rounded-md bg-neutral-800/60 border border-neutral-700 px-4 py-2 text-sm text-neutral-200">
						Here are examples of our notable works:
					</div>
				</div>

				{/* GRID (fixed to match screenshot) */}
				<div className="border-t border-b border-neutral-800">
					<div className="grid grid-cols-1 md:grid-cols-2">
						{works.map((work, idx) => {
							const isLeftCol = idx % 2 === 0;
							const isLastRow =
								idx >= works.length - (works.length % 2 === 0 ? 2 : 1);

							return (
								<div
									key={work.title}
									className={[
										"p-8 md:p-10",
										"border-neutral-800",
										// middle vertical divider
										isLeftCol ? "md:border-r" : "",
										// row divider (skip last row)
										!isLastRow ? "border-b" : "",
									].join(" ")}
								>
									{/* top small label */}
									<div className="text-sm text-neutral-500 mb-6 tracking-wide">
										{work.category || work.topLabel || "Project"}
									</div>

									{/* image */}
									<div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-950">
										<Image
											src={work.image}
											alt={work.title}
											fill
											className="object-cover"
											priority
										/>
									</div>

									{/* bottom content */}
									<div className="mt-7">
										<div className="flex items-start justify-between gap-6">
											<div className="min-w-0">
												<h3 className="text-xl font-semibold text-white">
													{work.title}
												</h3>

												{/* URL pill */}
												{work.link && (
													<div className="mt-3 inline-flex items-center rounded-md bg-neutral-800/60 border border-neutral-700 px-3 py-2 text-sm text-neutral-400 max-w-full">
														<span className="truncate">{work.link}</span>
													</div>
												)}
											</div>

											{/* external button */}
											{work.link && (
												<a
													href={work.link}
													target="_blank"
													rel="noopener noreferrer"
													aria-label="Open project"
													className="shrink-0 mt-1 inline-flex h-10 w-10 items-center justify-center rounded-md border border-neutral-800 bg-neutral-900 text-indigo-300 hover:text-indigo-200 hover:border-neutral-700 transition"
												>
													↗
												</a>
											)}
										</div>

										{/* description */}
										{work.description && (
											<p className="mt-5 text-sm leading-relaxed text-neutral-500">
												{work.description}
											</p>
										)}
									</div>
								</div>
							);
						})}
					</div>
				</div>
			</div>
		</section>
	);
}
