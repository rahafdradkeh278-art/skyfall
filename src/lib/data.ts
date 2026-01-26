export const pages = [
	"home",
	"services",
	"work",
	"process",
	"about",
	"careers",
];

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
		name: "Design",
		summary:
			"At Squareup, our design team is passionate about creating stunning, user-centric designs that captivate your audience and elevate your brand. We believe that great design is not just about aesthetics; it's about creating seamless and intuitive user experiences.",
		tagline: "Our design services include:",
		subcategories: [
			{
				name: "User Experience (UX) Design",
				features: [
					{
						icon: "/assets/svgs/window-click.svg",
						name: "User Research and Persona Development",
					},
					{
						icon: "/assets/svgs/document-click.svg",
						name: "Information Architecture and Wireframing",
					},
					{
						icon: "/assets/svgs/radio-click.svg",
						name: "Interactive Prototyping and User Testing",
					},
					{
						icon: "/assets/svgs/up-down-stars.svg",
						name: "UI Design and Visual Branding",
					},
				],
			},
			{
				name: "User Interface (UI) Design",
				features: [
					{
						icon: "/assets/svgs/speedy-click.svg",
						name: "Intuitive and Visually Appealing Interface Design",
					},
					{
						icon: "/assets/svgs/ladybug.svg",
						name: "Custom Iconography and Illustration",
					},
					{
						icon: "/assets/svgs/pen-tip.svg",
						name: "Typography and Color Palette Selection",
					},
					{
						icon: "/assets/svgs/blocks-scroll.svg",
						name: "Responsive Design for Various Devices",
					},
				],
			},
			{
				name: "Branding and Identity",
				features: [
					{
						icon: "/assets/svgs/circle.svg",
						name: "Logo Design and Visual Identity Development",
					},
					{
						icon: "/assets/svgs/all-directions.svg",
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
