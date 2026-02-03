export const pages = [
	"home",
	"services",
	"work",
	"process",
	"about",
	"careers",
];

/* =========================
   SERVICES TYPES + DATA
========================= */

export type ServiceCategory = {
	name: string;
	summary: string;
	tagline: string;
	subcategories: ServiceSubcategory[];
};

export type ServiceSubcategory = {
	name: string;
	features: FeatureItem[];
};

export type FeatureItem = {
	icon: string;
	name: string;
};

export const services: ServiceCategory[] = [
	{
		name: "At Skyfall",
		summary:
			"At Squareup, our design team is passionate about creating stunning, user-centric designs that captivate your audience and elevate your brand. We believe that great design is not just about aesthetics; it's about creating seamless and intuitive user experiences.",
		tagline: "Our design services include:",
		subcategories: [
			{
				name: "User Experience (UX) Design",
				features: [
					{
						icon: "/assets/images/chic.png",
						name: "User Research and Persona Development",
					},
					{
						icon: "/assets/images/hungry.png",
						name: "Information Architecture and Wireframing",
					},
					{
						icon: "/assets/images/event.png",
						name: "Interactive Prototyping and User Testing",
					},
					{
						icon: "/assets/images/pro.png",
						name: "UI Design and Visual Branding",
					},
				],
			},
			{
				name: "User Interface (UI) Design",
				features: [
					{
						icon: "/assets/images/dream.png",
						name: "Intuitive and Visually Appealing Interface Design",
					},
					{
						icon: "/assets/images/fit.png",
						name: "Custom Iconography and Illustration",
					},
					{
						icon: "/assets/images/global.png",
						name: "Typography and Color Palette Selection",
					},
					{
						icon: "/assets/images/edu.png",
						name: "Responsive Design for Various Devices",
					},
				],
			},
			{
				name: "Branding and Identity",
				features: [
					{
						icon: "/assets/images/wand.png",
						name: "Logo Design and Visual Identity Development",
					},
					{
						icon: "/assets/images/connect.png",
						name: "Brand Strategy and Positioning",
					},
					{
						icon: "/assets/svgs/graph.svg",
						name: "Brand Guidelines and Style Guides",
					},
					{
						icon: "/assets/svgs/book.svg",
						name: "Marketing Collateral Design (Brochures, Business Cards, etc.)",
					},
				],
			},
		],
	},
	{
		name: "Engineering",
		summary:
			"Our engineering team combines technical expertise with a passion for innovation to build robust and scalable digital solutions. We leverage the latest technologies and best practices to deliver high-performance applications tailored to your specific needs.",
		tagline: "Our engineering services include:",
		subcategories: [
			{
				name: "Web Development",
				features: [
					{
						icon: "/assets/svgs/code.svg",
						name: "Front-End Development (HTML, CSS, JavaScript)",
					},
					{
						icon: "/assets/svgs/terminal.svg",
						name: "Back-End Development (PHP, Python, Ruby)",
					},
					{
						icon: "/assets/svgs/settings.svg",
						name: "Content Management System (CMS) Development (WordPress, Drupal)",
					},
					{
						icon: "/assets/svgs/beacon.svg",
						name: "E-Commerce Platform Development (Magento, Shopify)",
					},
				],
			},
			{
				name: "Mobile App Development",
				features: [
					{
						icon: "/assets/svgs/platter-filled-ipad.svg",
						name: "Native iOS and Android App Development",
					},
					{
						icon: "/assets/svgs/arrow-turn-up-forward-iphone.svg",
						name: "Cross-Platform App Development (React Native, Flutter)",
					},
					{
						icon: "/assets/svgs/cursor-arrow.svg",
						name: "App Prototyping and UI/UX Design Integration",
					},
					{
						icon: "/assets/svgs/hand-point.svg",
						name: "App Testing, Deployment, and Maintenance",
					},
				],
			},
			{
				name: "Custom Software Development",
				features: [
					{
						icon: "/assets/svgs/dashed-badge-record.svg",
						name: "Enterprise Software Development",
					},
					{
						icon: "/assets/svgs/sparkels-filled-tv.svg",
						name: "Custom Web Application Development",
					},
					{
						icon: "/assets/svgs/plus-blocks.svg",
						name: "Integration with Third-Party APIs and Systems",
					},
					{
						icon: "/assets/svgs/stack.svg",
						name: "Legacy System Modernization and Migration",
					},
				],
			},
		],
	},
	{
		name: "Project Management",
		summary:
			"Our experienced project management team ensures that your projects are delivered on time, within budget, and according to your specifications. We follow industry-standard methodologies and employ effective communication and collaboration tools to keep you informed throughout the development process.",
		tagline: "Our project management services include:",
		subcategories: [
			{
				name: "Project Planning and Scoping",
				features: [
					{
						icon: "/assets/svgs/inbox.svg",
						name: "Requirements Gathering and Analysis",
					},
					{
						icon: "/assets/svgs/latency.svg",
						name: "Project Roadmap and Timeline Development",
					},
					{
						icon: "/assets/svgs/minimize.svg",
						name: "Resource Allocation and Task Assignment",
					},
					{
						icon: "/assets/svgs/latency.svg",
						name: "Risk Assessment and Mitigation Strategies",
					},
				],
			},
			{
				name: "Agile Development",
				features: [
					{
						icon: "/assets/svgs/inbox-filled.svg",
						name: "Iterative Development and Sprints",
					},
					{
						icon: "/assets/svgs/database.svg",
						name: "Scrum or Kanban Methodology Implementation",
					},
					{
						icon: "/assets/svgs/bag.svg",
						name: "Regular Progress Updates and Demos",
					},
					{
						icon: "/assets/svgs/magic-wand.svg",
						name: "Continuous Improvement and Feedback Incorporation",
					},
				],
			},
			{
				name: "Quality Assurance and Testing",
				features: [
					{
						icon: "/assets/svgs/puzzle-piece.svg",
						name: "Test Planning and Execution",
					},
					{
						icon: "/assets/svgs/shield.svg",
						name: "Functional and Usability Testing",
					},
					{
						icon: "/assets/svgs/chart.svg",
						name: "Performance and Security Testing",
					},
					{
						icon: "/assets/svgs/wrench.svg",
						name: "Bug Tracking and Issue Resolution",
					},
				],
			},
		],
	},
];

/* =========================
   WORK TYPES + DATA (FIXED)
========================= */

export type WorkItem = {
	topLabel: string | undefined;
	category?: string; // top small label (like screenshot)
	title: string;
	description: string;
	summary?: string;
	image: string;
	link: string;
};

export const works: WorkItem[] = [
	{
		category: "E-Commerce Platform for Fashion Hub",
		title: "Chic Boutique",
		description:
			"We developed a visually stunning and user-friendly e-commerce platform for Chic Boutique, a renowned fashion retailer. The platform featured seamless product browsing, secure payment integration, and personalized recommendations, resulting in increased online sales and customer satisfaction.",
		image: "/assets/images/chic.png",
		link: "https://www.chicboutique.com",
		topLabel: undefined,
	},
	{
		category: "Mobile App for Food Delivery Service",
		title: "HungryBites",
		description:
			"HungryBites approached us to create a mobile app that streamlined their food delivery service. The app included features like real-time order tracking, easy menu customization, and secure payment options, resulting in improved customer convenience and operational efficiency.",
		image: "/assets/images/hungry.png",
		link: "https://www.hungrybites.com",
		topLabel: undefined,
	},
	{
		category: "Event Management Platform",
		title: "EventMasters",
		description:
			"An event management platform with booking, ticketing, and attendee tools to streamline operations and enhance user experience.",
		image: "/assets/images/event.png",
		link: "https://www.eventmasters.com",
		topLabel: undefined,
	},
	{
		category: "Logistics & Operations System",
		title: "ProTech Solutions",
		description:
			"A scalable logistics system that automates inventory, order processing, and tracking to boost operational efficiency.",
		image: "/assets/images/pro.png",
		link: "https://www.protechsolutions.com",
		topLabel: undefined,
	},
	{
		category: "Real Estate Portal",
		title: "Dream Homes Realty",
		description:
			"A real estate portal with advanced filters, interactive maps, and a clean UI to help users find their dream homes easily.",
		image: "/assets/images/dream.png",
		link: "https://www.dreamhomesrealty.com",
		topLabel: undefined,
	},
	{
		category: "Fitness Tracking App",
		title: "FitLife Tracker",
		description:
			"A fitness app offering personalized workout plans, activity tracking, and social sharing to promote healthier lifestyles.",
		image: "/assets/images/fit.png",
		link: "https://www.fitlifetracker.com",
		topLabel: undefined,
	},
	{
		category: "Supply Chain Optimization",
		title: "Global Logistics Solutions",
		description:
			"Custom software for supply chain optimization, including inventory management, order automation, and logistics tracking.",
		image: "/assets/images/global.png",
		link: "https://www.globallogisticssolutions.com",
		topLabel: undefined,
	},
	{
		category: "Online Learning Platform",
		title: "EduConnect",
		description:
			"An online learning platform with virtual classrooms, multimedia content, and student progress tracking for all ages.",
		image: "/assets/images/edu.png",
		link: "https://www.educonnect.com",
		topLabel: undefined,
	},
	{
		category: "Travel Planning App",
		title: "WanderWise",
		description:
			"A travel planning app with personalized itineraries, destination guides, and booking tools for seamless exploration.",
		image: "/assets/images/wand.png",
		link: "https://www.wanderwise.com",
		topLabel: undefined,
	},
	{
		category: "CRM Web Application",
		title: "ConnectCRM",
		description:
			"A CRM web app with lead management, communication tracking, and analytics to help businesses grow customer relationships.",
		image: "/assets/images/connect.png",
		link: "https://www.connectcrm.com",
		topLabel: undefined,
	},
];
