"use client";

import Image from "next/image";
import { useState } from "react";

const reasonOptions = [
	"Web Design",
	"Collaboration",
	"Mobile App Design",
	"Others",
];

const faqs = [
	{
		q: "What services does SquareUp provide?",
		a: "SquareUp offers a range of services including design, engineering, and project management. We specialize in user experience design, web development, mobile app development, custom software development, branding and identity, and more.",
	},
	{
		q: "How can SquareUp help my business?",
		a: "We help businesses build digital products, improve customer experiences, simplify workflows, and create scalable software solutions that support real business growth.",
	},
	{
		q: "What industries does SquareUp work with?",
		a: "SquareUp works across multiple industries including Ed-Tech, Fin-Tech, Med-Tech, Startups, real estate, e-commerce, and service-based businesses.",
	},
	{
		q: "How long does it take to complete a project with SquareUp?",
		a: "The timeline depends on the size and complexity of the project. During discovery and planning, we provide a clear timeline with milestones and delivery expectations.",
	},
	{
		q: "Do you offer ongoing support and maintenance after the project is completed?",
		a: "Yes. We provide ongoing support, optimization, bug fixing, maintenance, and future enhancements after launch.",
	},
	{
		q: "Can you work with existing design or development frameworks?",
		a: "Yes. We can work with your current design systems, frontend stacks, backend technologies, and existing workflows.",
	},
	{
		q: "How involved will I be in the project development process?",
		a: "You will be involved throughout the process through discovery sessions, reviews, testing, feedback cycles, and milestone approvals.",
	},
	{
		q: "Can you help with website or app maintenance and updates?",
		a: "Yes. We can help with updates, improvements, security fixes, content changes, and long-term maintenance for both websites and apps.",
	},
];

function SectionBanner({
	title,
	subtitle,
}: {
	title: string;
	subtitle?: string;
}) {
	return (
		<div className="relative overflow-hidden border-x border-t border-white/10">
			<Image
				src="/assets/images/services-cta.jpg"
				alt="services-cta.jpg"
				fill
				className="object-cover"
			/>
			<div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(8,8,12,0.72),rgba(8,8,12,0.9))]" />
			<div className="relative px-6 py-24 text-center md:px-10 md:py-28">
				<h2 className="font-sans text-3xl font-semibold tracking-tight text-white md:text-4xl">
					{title}
				</h2>

				{subtitle ? (
					<p className="mx-auto mt-6 max-w-4xl text-sm leading-8 text-white/60 md:text-[15px]">
						{subtitle}
					</p>
				) : null}
			</div>
		</div>
	);
}

export default function Contact() {
	const [openIndex, setOpenIndex] = useState<number | null>(0);
	const [formData, setFormData] = useState({
		fullName: "",
		email: "",
		message: "",
		reasons: ["Web Design"] as string[],
	});

	const half = Math.ceil(faqs.length / 2);

	const handleReasonToggle = (reason: string) => {
		setFormData((prev) => ({
			...prev,
			reasons: prev.reasons.includes(reason)
				? prev.reasons.filter((r) => r !== reason)
				: [...prev.reasons, reason],
		}));
	};

	const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
		e.preventDefault();
		console.log("Form submitted:", formData);
	};

	const Item = ({ faq, index }: { faq: (typeof faqs)[0]; index: number }) => {
		const isOpen = openIndex === index;

		return (
			<div className="border-b border-white/10">
				<button
					onClick={() => setOpenIndex(isOpen ? null : index)}
					className="w-full px-8 py-10 text-left md:px-10 md:py-12"
					type="button"
				>
					<div className="flex items-start gap-5">
						<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/[0.03] text-xl font-semibold text-white/90">
							{String(index + 1).padStart(2, "0")}
						</div>

						<div className="flex-1 pt-1">
							<div className="flex items-start justify-between gap-4">
								<h3 className="max-w-[520px] text-[16px] font-medium leading-snug text-white md:text-[20px]">
									{faq.q}
								</h3>
								<span className="text-2xl leading-none text-white/80">
									{isOpen ? "×" : "+"}
								</span>
							</div>

							{isOpen ? (
								<p className="mt-5 max-w-[560px] text-[14px] leading-8 text-white/60">
									{faq.a}
								</p>
							) : null}
						</div>
					</div>
				</button>
			</div>
		);
	};

	return (
		<section className="bg-[#171717] text-white">
			<div className="mx-auto w-full max-w-[1536px] border-x border-white/10 px-[14px] pb-8 md:px-[30px] md:pb-10">
				{/* Hero */}
				<div className="relative min-h-[250px] overflow-hidden border-b border-white/10 md:min-h-[300px]">
					<Image
						src="/assets/images/services-hero.jpg"
						alt="services-hero.jpg"
						fill
						className="object-cover"
					/>
					<div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(8,8,12,0.55),rgba(8,8,12,0.82))]" />

					<div className="relative z-10 flex min-h-[250px] items-center justify-center px-5 text-center md:min-h-[300px]">
						<div className="max-w-[760px]">
							<h1 className="m-0 text-[2.1rem] font-bold leading-[1.05] tracking-[-0.03em] text-white md:text-[2.9rem]">
								Contact Us
							</h1>
							<p className="mx-auto mt-[18px] max-w-[620px] text-[0.86rem] leading-[1.7] text-white/70 md:text-[0.95rem]">
								Get in touch with us today and let us help you with any
								questions or inquiries you may have.
							</p>
						</div>
					</div>
				</div>

				{/* Info Bar */}
				<div className="flex flex-wrap items-center justify-center gap-[14px] px-0 py-5 md:px-4 md:py-[30px]">
					<div className="flex min-h-11 items-center gap-[10px] rounded-[7px] border border-white/10 bg-white/[0.04] px-4 text-[0.84rem] text-white/90">
						<svg
							aria-hidden="true"
							focusable="false"
							width="18"
							height="18"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="1.8"
							className="shrink-0 text-white/60"
						>
							<rect x="2" y="4" width="20" height="16" rx="2" />
							<path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
						</svg>
						<span>a.alrjadaa@skyfall-enterprises.com</span>
					</div>

					<div className="flex min-h-11 items-center gap-[10px] rounded-[7px] border border-white/10 bg-white/[0.04] px-4 text-[0.84rem] text-white/90">
						<svg
							aria-hidden="true"
							focusable="false"
							width="18"
							height="18"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="1.8"
							className="shrink-0 text-white/60"
						>
							<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.82 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.77 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
						</svg>
						<span>+962 79 7016535</span>
					</div>

					<div className="flex min-h-11 items-center gap-[10px] rounded-[7px] border border-white/10 bg-white/[0.04] px-4 text-[0.84rem] text-white/90">
						<svg
							aria-hidden="true"
							focusable="false"
							width="18"
							height="18"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="1.8"
							className="shrink-0 text-white/60"
						>
							<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
							<circle cx="12" cy="10" r="3" />
						</svg>
						<span>Amman, Jordan</span>
					</div>
				</div>

				{/* Form Area */}
				<div className="grid min-h-[520px] grid-cols-1 border-y border-white/10 md:grid-cols-[minmax(30px,1fr)_minmax(700px,860px)_minmax(30px,1fr)]">
					<div className="hidden border-r border-white/5 md:block" />

					<div className="px-[14px] py-7 md:px-[46px] md:py-[46px]">
						<div className="mb-[22px] grid grid-cols-1 gap-[22px] md:grid-cols-2">
							<div className="rounded-[10px] border border-white/10 bg-[#232323] px-[22px] pb-4 pt-[18px]">
								<label
									htmlFor="contact-full-name"
									className="mb-4 block text-[0.94rem] font-medium text-white/90"
								>
									Full Name
								</label>
								<input
									id="contact-full-name"
									type="text"
									className="w-full border-b border-white/10 bg-transparent px-0 pb-[10px] pt-2 text-[0.9rem] text-white outline-none placeholder:text-white/25 focus:border-b-violet-600"
									placeholder="Type here"
									value={formData.fullName}
									onChange={(e) =>
										setFormData({ ...formData, fullName: e.target.value })
									}
								/>
							</div>

							<div className="rounded-[10px] border border-white/10 bg-[#232323] px-[22px] pb-4 pt-[18px]">
								<label
									htmlFor="contact-email"
									className="mb-4 block text-[0.94rem] font-medium text-white/90"
								>
									Email
								</label>
								<input
									id="contact-email"
									type="email"
									className="w-full border-b border-white/10 bg-transparent px-0 pb-[10px] pt-2 text-[0.9rem] text-white outline-none placeholder:text-white/25 focus:border-b-violet-600"
									placeholder="Type here"
									value={formData.email}
									onChange={(e) =>
										setFormData({ ...formData, email: e.target.value })
									}
								/>
							</div>
						</div>

						<div className="mb-[22px] rounded-[10px] border border-white/10 bg-[#232323] px-[22px] pb-4 pt-[18px]">
							<p className="mb-4 block text-[0.94rem] font-medium text-white/90">
								Why are you contacting us?
							</p>

							<div className="grid grid-cols-1 gap-x-[42px] gap-y-[18px] pt-1 md:grid-cols-2">
								{reasonOptions.map((reason) => {
									const checkboxId = `reason-${reason
										.toLowerCase()
										.replace(/\s+/g, "-")}`;

									return (
										<label
											key={reason}
											htmlFor={checkboxId}
											className="flex cursor-pointer items-center gap-[10px] text-[0.88rem] text-white/75"
										>
											<input
												id={checkboxId}
												type="checkbox"
												className="peer sr-only"
												checked={formData.reasons.includes(reason)}
												onChange={() => handleReasonToggle(reason)}
											/>
											<span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border border-white/15 bg-white/[0.02] peer-checked:border-violet-700 peer-checked:bg-violet-700 peer-checked:after:block after:hidden after:h-[7px] after:w-[4px] after:-translate-y-px after:rotate-45 after:border-b-2 after:border-r-2 after:border-white after:content-['']" />
											<span>{reason}</span>
										</label>
									);
								})}
							</div>
						</div>

						<div className="mb-[22px] rounded-[10px] border border-white/10 bg-[#232323] px-[22px] pb-4 pt-[18px]">
							<label
								htmlFor="contact-message"
								className="mb-4 block text-[0.94rem] font-medium text-white/90"
							>
								Your Message
							</label>
							<textarea
								id="contact-message"
								rows={5}
								className="min-h-[86px] w-full resize-y border-b border-white/10 bg-transparent px-0 pb-[10px] pt-2 text-[0.9rem] leading-[1.7] text-white outline-none placeholder:text-white/25 focus:border-b-violet-600"
								placeholder="Type here"
								value={formData.message}
								onChange={(e) =>
									setFormData({ ...formData, message: e.target.value })
								}
							/>
						</div>

						<div className="flex justify-center pt-[2px]">
							<button
								type="button"
								onClick={handleSubmit}
								className="min-w-[86px] rounded-lg bg-violet-700 px-7 py-3 text-[0.92rem] font-semibold text-white transition hover:-translate-y-px hover:bg-violet-600"
							>
								Submit
							</button>
						</div>
					</div>

					<div className="hidden border-l border-white/5 md:block" />
				</div>

				{/* Footer Bar */}
				<div className="border-b border-white/10">
					<div className="flex min-h-[92px] flex-col md:flex-row">
						<div className="flex flex-1 items-center justify-center gap-[14px] border-b border-white/10 px-[22px] py-[18px] md:border-b-0 md:border-r md:border-white/10">
							<span className="text-[0.84rem] text-white/60">
								Operating Days
							</span>
							<span className="inline-flex min-h-8 items-center rounded-md border border-white/10 bg-white/[0.05] px-[14px] text-[0.82rem] text-white/85">
								Monday to Friday
							</span>
						</div>

						<div className="flex flex-1 items-center justify-center gap-[14px] px-[22px] py-[18px]">
							<span className="text-[0.84rem] text-white/60">
								Stay Connected
							</span>

							<div className="flex gap-2">
								<a
									href="https://facebook.com"
									target="_blank"
									rel="noreferrer"
									className="flex h-[34px] w-[34px] items-center justify-center rounded-md border border-white/10 bg-white/[0.05] text-white/80 transition hover:border-violet-700 hover:bg-violet-700 hover:text-white"
								>
									<span className="sr-only">Facebook</span>
									<svg
										aria-hidden="true"
										focusable="false"
										width="17"
										height="17"
										viewBox="0 0 24 24"
										fill="currentColor"
									>
										<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
									</svg>
								</a>

								<a
									href="https://twitter.com"
									target="_blank"
									rel="noreferrer"
									className="flex h-[34px] w-[34px] items-center justify-center rounded-md border border-white/10 bg-white/[0.05] text-white/80 transition hover:border-violet-700 hover:bg-violet-700 hover:text-white"
								>
									<span className="sr-only">Twitter</span>
									<svg
										aria-hidden="true"
										focusable="false"
										width="17"
										height="17"
										viewBox="0 0 24 24"
										fill="currentColor"
									>
										<path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
									</svg>
								</a>

								<a
									href="https://linkedin.com"
									target="_blank"
									rel="noreferrer"
									className="flex h-[34px] w-[34px] items-center justify-center rounded-md border border-white/10 bg-white/[0.05] text-white/80 transition hover:border-violet-700 hover:bg-violet-700 hover:text-white"
								>
									<span className="sr-only">LinkedIn</span>
									<svg
										aria-hidden="true"
										focusable="false"
										width="17"
										height="17"
										viewBox="0 0 24 24"
										fill="currentColor"
									>
										<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
										<rect x="2" y="9" width="4" height="12" />
										<circle cx="4" cy="4" r="2" />
									</svg>
								</a>
							</div>
						</div>
					</div>
				</div>

				{/* FAQ */}
				<section className="bg-[#0b0b0f] pb-24 pt-8 md:pt-10">
					<div className="mx-auto max-w-[1400px] px-0">
						<SectionBanner title="Frequently Asked Questions" />

						<div className="grid grid-cols-1 border-x border-b border-white/10 bg-[#0d0d10] md:grid-cols-2">
							<div className="md:border-r md:border-white/10">
								{faqs.slice(0, half).map((faq, i) => (
									<Item key={faq.q} faq={faq} index={i} />
								))}
							</div>

							<div>
								{faqs.slice(half).map((faq, i) => (
									<Item key={faq.q} faq={faq} index={i + half} />
								))}
							</div>
						</div>
					</div>
				</section>
			</div>
		</section>
	);
}
