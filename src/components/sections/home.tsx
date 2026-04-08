"use client";

import Image from "next/image";
import Link from "next/link";
import { type ReactNode, useState } from "react";

function HomeHero() {
	const industries = ["Ed-Tech", "Fin-Tech", "Med-Tech", "Startups"];

	return (
		<section className="relative overflow-hidden border-b border-white/10 bg-[#0a0a0d]">
			<div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.12),transparent_38%)]" />
			<div className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:16px_16px]" />
			<div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-[linear-gradient(to_top,rgba(10,10,13,1),rgba(10,10,13,0))]" />

			<div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center overflow-hidden">
				<div className="relative h-[270px] w-[1180px]">
					<div className="absolute bottom-0 left-1/2 h-[190px] w-[1040px] -translate-x-1/2 rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(88,28,135,0.18)_0%,rgba(88,28,135,0.08)_36%,rgba(0,0,0,0)_72%)] blur-sm" />
					<div className="absolute bottom-0 left-1/2 h-[205px] w-[1080px] -translate-x-1/2 opacity-45 [background-image:linear-gradient(to_right,rgba(139,92,246,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(139,92,246,0.06)_1px,transparent_1px)] [background-size:8px_8px] [clip-path:polygon(0%_100%,8%_86%,15%_89%,22%_71%,29%_79%,36%_51%,44%_61%,50%_36%,57%_55%,64%_38%,71%_60%,78%_49%,86%_75%,93%_64%,100%_100%)]" />
					<div className="absolute bottom-[6px] left-1/2 h-[185px] w-[980px] -translate-x-1/2 border-t border-violet-500/10 opacity-55 [clip-path:polygon(0%_100%,7%_86%,14%_89%,22%_71%,30%_78%,38%_50%,46%_61%,52%_32%,59%_52%,66%_37%,73%_57%,80%_46%,87%_70%,94%_62%,100%_100%)] bg-[linear-gradient(to_top,rgba(76,29,149,0.12),rgba(0,0,0,0))]" />
				</div>
			</div>

			<div className="relative z-10 mx-auto max-w-[1400px] px-5 md:px-8">
				<div className="border-x border-white/10 px-6 pb-24 pt-20 md:px-10 md:pb-28 md:pt-24">
					<div className="mx-auto flex min-h-[560px] max-w-[860px] flex-col items-center justify-center text-center md:min-h-[620px]">
						<h1 className="font-sans text-[40px] font-semibold leading-[1.08] tracking-tight text-white md:text-[56px] lg:text-[64px]">
							A Data-Driven Software
							<br />
							&amp; Business Company
						</h1>

						<div className="mx-auto mt-8 flex w-full max-w-[720px] flex-wrap items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-5 backdrop-blur-[2px]">
							{industries.map((item, index) => (
								<div key={item} className="flex items-center gap-3">
									<span className="rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm text-white/85 md:text-[15px]">
										{item}
									</span>
									{index === 2 ? (
										<span className="hidden text-white/40 md:inline">and</span>
									) : null}
								</div>
							))}
						</div>

						<div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
							<Link
								href="/work"
								className="relative z-20 rounded-xl border border-white/10 bg-white/[0.03] px-7 py-4 text-sm font-medium text-white transition hover:bg-white/[0.06]"
							>
								Our Works
							</Link>

							<Link
								href="/contact"
								className="relative z-20 rounded-xl bg-violet-600 px-7 py-4 text-sm font-medium text-white transition hover:bg-violet-500"
							>
								Contact Us
							</Link>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

function LogoZapier() {
	return (
		<div className="flex items-center gap-2 text-white/95">
			<svg
				aria-hidden="true"
				focusable="false"
				width="16"
				height="16"
				viewBox="0 0 18 18"
				fill="none"
				className="shrink-0"
			>
				<path
					d="M9 1.5V16.5M1.5 9H16.5M3.6 3.6L14.4 14.4M14.4 3.6L3.6 14.4"
					stroke="currentColor"
					strokeWidth="1.6"
					strokeLinecap="round"
				/>
			</svg>
			<span className="text-[16px] font-semibold tracking-tight md:text-[18px]">
				zapier
			</span>
		</div>
	);
}

function LogoSpotify() {
	return (
		<div className="flex items-center gap-2 text-white/95">
			<svg
				aria-hidden="true"
				focusable="false"
				width="24"
				height="24"
				viewBox="0 0 26 26"
				fill="none"
				className="shrink-0"
			>
				<circle
					cx="13"
					cy="13"
					r="12"
					stroke="currentColor"
					strokeWidth="1.5"
				/>
				<path
					d="M7.2 10.2C11.2 8.9 15.4 9.1 18.8 11"
					stroke="currentColor"
					strokeWidth="1.7"
					strokeLinecap="round"
				/>
				<path
					d="M7.9 13.3C11 12.4 14.2 12.6 17 14.1"
					stroke="currentColor"
					strokeWidth="1.6"
					strokeLinecap="round"
				/>
				<path
					d="M8.8 16.1C11 15.5 13.4 15.7 15.5 16.8"
					stroke="currentColor"
					strokeWidth="1.4"
					strokeLinecap="round"
				/>
			</svg>
			<span className="text-[16px] font-semibold tracking-tight md:text-[18px]">
				Spotify
			</span>
		</div>
	);
}

function LogoZoom() {
	return (
		<span className="text-[16px] font-semibold tracking-tight text-white/95 md:text-[18px]">
			zoom
		</span>
	);
}

function LogoSlack() {
	return (
		<div className="flex items-center gap-2 text-white/95">
			<svg
				aria-hidden="true"
				focusable="false"
				width="22"
				height="22"
				viewBox="0 0 24 24"
				fill="none"
				className="shrink-0"
			>
				<rect
					x="10.4"
					y="2.2"
					width="3.2"
					height="7.2"
					rx="1.6"
					fill="currentColor"
				/>
				<rect
					x="10.4"
					y="14.6"
					width="3.2"
					height="7.2"
					rx="1.6"
					fill="currentColor"
				/>
				<rect
					x="14.6"
					y="10.4"
					width="7.2"
					height="3.2"
					rx="1.6"
					fill="currentColor"
				/>
				<rect
					x="2.2"
					y="10.4"
					width="7.2"
					height="3.2"
					rx="1.6"
					fill="currentColor"
				/>
				<rect
					x="14.1"
					y="4.2"
					width="3.2"
					height="7.2"
					rx="1.6"
					transform="rotate(90 14.1 4.2)"
					fill="currentColor"
				/>
				<rect
					x="21.8"
					y="14.1"
					width="3.2"
					height="7.2"
					rx="1.6"
					transform="rotate(180 21.8 14.1)"
					fill="currentColor"
				/>
				<rect
					x="9.9"
					y="21.8"
					width="3.2"
					height="7.2"
					rx="1.6"
					transform="rotate(-90 9.9 21.8)"
					fill="currentColor"
				/>
				<rect
					x="2.2"
					y="9.9"
					width="3.2"
					height="7.2"
					rx="1.6"
					fill="currentColor"
				/>
			</svg>
			<span className="text-[16px] font-semibold tracking-tight md:text-[18px]">
				slack
			</span>
		</div>
	);
}

function LogoAmazon() {
	return (
		<div className="flex flex-col items-center text-white/95">
			<span className="text-[16px] font-semibold tracking-tight md:text-[18px]">
				amazon
			</span>
			<svg
				aria-hidden="true"
				focusable="false"
				width="52"
				height="10"
				viewBox="0 0 58 10"
				fill="none"
			>
				<path
					d="M4 2.5C14 8.5 34 8.5 52 2.8"
					stroke="currentColor"
					strokeWidth="1.4"
					strokeLinecap="round"
				/>
				<path
					d="M48.5 1.9L52.8 2.7L49.8 5.4"
					stroke="currentColor"
					strokeWidth="1.4"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>
		</div>
	);
}

function LogoAdobe() {
	return (
		<div className="flex items-center gap-2 text-white/95">
			<svg
				aria-hidden="true"
				focusable="false"
				width="22"
				height="22"
				viewBox="0 0 24 24"
				fill="none"
				className="shrink-0"
			>
				<path d="M2 22L8.5 2H12L5.7 22H2Z" fill="currentColor" />
				<path d="M22 22L15.5 2H12L18.3 22H22Z" fill="currentColor" />
				<path d="M8.1 22L12 13.4L15.9 22H8.1Z" fill="currentColor" />
			</svg>
			<span className="text-[16px] font-semibold tracking-tight md:text-[18px]">
				Adobe
			</span>
		</div>
	);
}

function TrustedBy() {
	return (
		<section className="bg-[#0b0b0f]">
			<div className="mx-auto max-w-[1400px] px-5 md:px-8">
				<div className="relative border-x border-b border-white/10 bg-[#0d0d10]">
					<div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-[#111116] px-6 py-3 text-xs text-white/90 md:text-sm">
						Trusted By 250+ Companies
					</div>

					<div className="grid grid-cols-2 gap-y-12 px-10 py-14 md:grid-cols-6 md:px-14 md:py-14">
						<div className="flex items-center justify-center">
							<LogoZapier />
						</div>
						<div className="flex items-center justify-center">
							<LogoSpotify />
						</div>
						<div className="flex items-center justify-center">
							<LogoZoom />
						</div>
						<div className="flex items-center justify-center">
							<LogoSlack />
						</div>
						<div className="flex items-center justify-center">
							<LogoAmazon />
						</div>
						<div className="flex items-center justify-center">
							<LogoAdobe />
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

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
				<h2 className="font-sans text-4xl font-semibold tracking-tight text-white md:text-5xl">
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

function IconBox({ children }: { children: ReactNode }) {
	return (
		<div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.03] text-lg text-violet-500 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
			{children}
		</div>
	);
}

function Avatar({ name }: { name: string }) {
	const initials = name
		.split(" ")
		.map((x) => x[0])
		.join("")
		.slice(0, 2)
		.toUpperCase();

	return (
		<div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(139,92,246,0.16))] text-xs font-semibold text-white">
			{initials}
		</div>
	);
}

const services = [
	{
		icon: "✎",
		title: "Design",
		description:
			"At Skyfall, our design team is passionate about creating stunning, user-centric designs that captivate your audience and elevate your brand. We believe that great design is not just about aesthetics; it's about creating seamless and intuitive user experiences.",
	},
	{
		icon: "✦",
		title: "Engineering",
		description:
			"Our engineering team combines technical expertise with a passion for innovation to build robust and scalable digital solutions. We leverage the latest technologies and best practices to deliver high-performance applications tailored to your specific needs.",
	},
	{
		icon: "⌘",
		title: "Project Management",
		description:
			"Our experienced project management team ensures that your projects are delivered on time, within budget, and according to your specifications. We follow industry-standard methodologies and employ effective communication and collaboration tools to keep you informed throughout the development process.",
	},
];

function Services() {
	return (
		<section className="bg-[#0b0b0f]">
			<div className="mx-auto max-w-[1400px] px-5 md:px-8">
				<SectionBanner
					title="Our Services"
					subtitle="Transform your brand with our innovative digital solutions that captivate and engage your audience."
				/>

				<div className="grid grid-cols-1 border-x border-b border-white/10 bg-[#0d0d10] md:grid-cols-3">
					{services.map((s, i) => (
						<div
							key={s.title}
							className={`flex min-h-[620px] flex-col border-b border-white/10 p-12 md:border-b-0 md:p-14 ${
								i !== services.length - 1
									? "md:border-r md:border-white/10"
									: ""
							}`}
						>
							<IconBox>{s.icon}</IconBox>

							<h3 className="mt-12 text-[30px] font-semibold tracking-tight text-white">
								{s.title}
							</h3>

							<p className="mt-8 flex-1 text-[15px] leading-8 text-white/60">
								{s.description}
							</p>

							<Link
								href="/services"
								className="mt-14 w-full rounded-lg border border-white/10 bg-white/[0.03] px-5 py-4 text-center text-sm text-white/90 transition hover:bg-white/[0.06]"
							>
								Learn More
							</Link>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

const testimonials = [
	{
		title:
			"SquareUp has been Instrumental in Transforming our Online Presence.",
		body: "Their team's expertise in web development and design resulted in a visually stunning e-commerce platform. Our online sales have skyrocketed, and we couldn't be happier.",
		name: "John Smith",
		role: "CEO of Chic Boutique",
	},
	{
		title: "Working with SquareUp was a breeze.",
		body: "They understood our vision for a mobile app that streamlined our food delivery service. The app they delivered exceeded our expectations, and our customers love the seamless ordering experience. SquareUp is a trusted partner we highly recommend.",
		name: "Sarah Johnson",
		role: "Founder of HungryBites.",
	},
	{
		title:
			"SquareUp developed a comprehensive booking and reservation system for our event management company.",
		body: "Their attention to detail and commitment to delivering a user-friendly platform was evident throughout the project. The system has streamlined our operations and enhanced our clients' event experiences.",
		name: "Mark Thompson",
		role: "CEO of EventMasters",
	},
	{
		title: "ProTech Solutions turned to SquareUp to automate our workflow",
		body: "They delivered an exceptional custom software solution. The system has significantly increased our productivity and reduced manual errors. SquareUp's expertise and professionalism have made them a trusted technology partner.",
		name: "Laura Adams",
		role: "COO of ProTech Solutions.",
	},
	{
		title:
			"SquareUp designed and developed a captivating web portal for showcasing our real estate listings.",
		body: "The platform is visually appealing and easy to navigate, allowing potential buyers to find their dream homes effortlessly. SquareUp's expertise in the real estate industry is unmatched.",
		name: "Michael Anderson",
		role: "Founder of Dream Homes Realty.",
	},
	{
		title:
			"FitLife Tracker wanted a mobile app that tracked fitness activities and provided personalized workout plans.",
		body: "SquareUp's team developed an intuitive and feature-rich app that has helped our users stay motivated and achieve their fitness goals. We highly recommend SquareUp for any health and fitness app development needs.",
		name: "Emily Turner",
		role: "CEO of FitLife Tracker",
	},
];

function WallOfSuccess() {
	return (
		<section className="bg-[#0b0b0f]">
			<div className="mx-auto max-w-[1400px] px-5 md:px-8">
				<SectionBanner
					title="Wall of Success"
					subtitle="What our Clients says About us"
				/>

				<div className="grid grid-cols-1 border-x border-b border-white/10 bg-[#0d0d10] md:grid-cols-2">
					{testimonials.map((t, i) => (
						<div
							key={t.name}
							className={`flex min-h-[520px] flex-col border-b border-white/10 p-12 md:p-14 ${
								i % 2 === 0 ? "md:border-r md:border-white/10" : ""
							}`}
						>
							<h3 className="max-w-[620px] text-[30px] font-medium leading-[1.2] text-white">
								{t.title}
							</h3>

							<p className="mt-10 max-w-[620px] flex-1 text-[15px] leading-9 text-white/60">
								{t.body}
							</p>

							<div className="mt-14 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
								<div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3">
									<Avatar name={t.name} />
									<div>
										<p className="text-[15px] font-medium text-white">
											{t.name}
										</p>
										<p className="text-sm text-white/50">{t.role}</p>
									</div>
								</div>

								<button
									type="button"
									className="rounded-lg border border-white/10 bg-white/[0.03] px-5 py-4 text-sm text-white/90 transition hover:bg-white/[0.06]"
								>
									Open Website
								</button>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

const features = [
	{
		icon: "◈",
		title: "Expertise",
		description:
			"Our team consists of highly skilled professionals who have a deep understanding of the digital landscape. We stay updated with the latest industry trends and best practices to deliver cutting-edge solutions.",
	},
	{
		icon: "◔",
		title: "Client-Centric Approach",
		description:
			"We prioritize our clients and their unique needs. We listen to your ideas, challenges, and goals, and tailor our services to meet your specific requirements. Your success is our success.",
	},
	{
		icon: "⚡",
		title: "Results-Driven Solutions",
		description:
			"Our primary focus is on delivering results. We combine creativity and technical expertise to create digital products that drive business growth, enhance user experiences, and provide a competitive advantage.",
	},
	{
		icon: "♛",
		title: "Collaborative Partnership",
		description:
			"We value long-term relationships with our clients. We see ourselves as your digital partner, providing ongoing support, maintenance, and updates to ensure your digital products continue to thrive.",
	},
];

function WhyChoose() {
	return (
		<section className="bg-[#0b0b0f]">
			<div className="mx-auto max-w-[1400px] px-5 md:px-8">
				<SectionBanner
					title="Why Choose Skyfall?"
					subtitle="Experience excellence in digital craftsmanship with our team of skilled professionals dedicated to delivering exceptional results."
				/>

				<div className="grid grid-cols-1 border-x border-b border-white/10 bg-[#0d0d10] md:grid-cols-2">
					{features.map((f, i) => (
						<div
							key={f.title}
							className={`min-h-[420px] border-b border-white/10 p-12 md:p-14 ${
								i % 2 === 0 ? "md:border-r md:border-white/10" : ""
							}`}
						>
							<IconBox>{f.icon}</IconBox>

							<h3 className="mt-12 text-[30px] font-medium text-white">
								{f.title}
							</h3>

							<p className="mt-10 max-w-[580px] text-[15px] leading-9 text-white/60">
								{f.description}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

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

function FAQ() {
	const [openIndex, setOpenIndex] = useState<number | null>(0);
	const half = Math.ceil(faqs.length / 2);

	const Item = ({ faq, index }: { faq: (typeof faqs)[0]; index: number }) => {
		const isOpen = openIndex === index;

		return (
			<div className="border-b border-white/10">
				<button
					type="button"
					onClick={() => setOpenIndex(isOpen ? null : index)}
					className="w-full px-8 py-10 text-left md:px-10 md:py-12"
				>
					<div className="flex items-start gap-5">
						<div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white/[0.03] text-2xl font-semibold text-white/90">
							{String(index + 1).padStart(2, "0")}
						</div>

						<div className="flex-1 pt-1">
							<div className="flex items-start justify-between gap-4">
								<h3 className="max-w-[520px] text-[18px] font-medium leading-snug text-white md:text-[24px]">
									{faq.q}
								</h3>
								<span className="text-3xl leading-none text-white/80">
									{isOpen ? "×" : "+"}
								</span>
							</div>

							{isOpen ? (
								<p className="mt-6 max-w-[580px] text-[15px] leading-9 text-white/60">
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
		<section className="bg-[#0b0b0f] pb-24">
			<div className="mx-auto max-w-[1400px] px-5 md:px-8">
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
	);
}

export default function HomeSection() {
	return (
		<>
			<HomeHero />
			<TrustedBy />
			<Services />
			<WallOfSuccess />
			<WhyChoose />
			<FAQ />
		</>
	);
}
