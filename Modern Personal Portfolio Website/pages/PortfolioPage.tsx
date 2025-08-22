import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Code2, Filter, Search } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';

const projects = [
	{
		id: 1,
		title: 'RAG Chatbot',
		description:
			'End-to-end NLP pipeline for PDF, CSV, and web ingestion with semantic search capabilities using advanced AI models and vector databases.',
		longDescription:
			'Built a sophisticated Retrieval-Augmented Generation chatbot that can process multiple document formats and provide contextual responses. Features include document parsing, embedding generation, semantic search, and conversational AI capabilities.',
		tech: ['Python', 'LangChain', 'PyTorch', 'IBM Slate', 'Vector DB', 'FastAPI'],
		category: 'AI/ML',
		githubUrl: '#',
		liveUrl: '#',
		featured: true,
		image:
			'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop',
	},
	{
		id: 2,
		title: 'Website Status Checker',
		description:
			'Real-time uptime monitoring tool with dashboard analytics, alert systems, and performance metrics tracking.',
		longDescription:
			'Comprehensive monitoring solution that tracks website availability, response times, and performance metrics. Includes email notifications, historical data visualization, and multi-region monitoring capabilities.',
		tech: ['HTML', 'JavaScript', 'REST APIs', 'Chart.js', 'Node.js'],
		category: 'Web Development',
		githubUrl: '#',
		liveUrl: '#',
		image:
			'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
	},
	{
		id: 3,
		title: 'Sort Visualizer',
		description:
			'Interactive educational tool with animated visualizations of sorting algorithms and complexity analysis.',
		longDescription:
			'Educational platform that helps students understand sorting algorithms through interactive visualizations. Features step-by-step animations, complexity comparisons, and customizable data sets.',
		tech: ['Python', 'Pygame', 'Algorithms', 'Data Structures'],
		category: 'Education',
		githubUrl: '#',
		liveUrl: '#',
		featured: true,
		image:
			'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600&h=400&fit=crop',
	},
	{
		id: 4,
		title: 'RecipeHub',
		description:
			'Social platform for recipe sharing with user authentication, ratings, reviews, and community features.',
		longDescription:
			'Full-stack social platform where users can share recipes, rate dishes, write reviews, and connect with other cooking enthusiasts. Features user profiles, recipe collections, and ingredient shopping lists.',
		tech: ['JavaScript', 'Node.js', 'MongoDB', 'Express', 'Socket.io'],
		category: 'Full-Stack',
		githubUrl: '#',
		liveUrl: '#',
		image:
			'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop',
	},
	{
		id: 5,
		title: 'Socioeconomic Impact Analysis',
		description:
			'Machine learning analysis of arrest patterns with data visualization and predictive modeling capabilities.',
		longDescription:
			'Comprehensive data analysis project using machine learning to identify socioeconomic factors affecting arrest patterns. Includes data preprocessing, feature engineering, model training, and interactive visualizations.',
		tech: ['Python', 'Jupyter', 'Scikit-learn', 'Pandas', 'Matplotlib', 'Seaborn'],
		category: 'Data Science',
		githubUrl: '#',
		liveUrl: '#',
		featured: true,
		image:
			'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
	},
	{
		id: 6,
		title: 'Food Rescue Campus Connect',
		description:
			'Platform for redistributing surplus food on campus with real-time matching and impact tracking.',
		longDescription:
			'Social impact platform that connects food donors with recipients on campus. Features real-time notifications, pickup scheduling, impact metrics, and gamification elements to encourage participation.',
		tech: ['TypeScript', 'Firebase', 'React', 'Cloud Functions', 'Maps API'],
		category: 'Social Impact',
		githubUrl: '#',
		liveUrl: '#',
		image:
			'https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=600&h=400&fit=crop',
	},
];

const categories = [
	'All',
	'AI/ML',
	'Web Development',
	'Data Science',
	'Full-Stack',
	'Education',
	'Social Impact',
];

export function PortfolioPage() {
	const [selectedCategory, setSelectedCategory] = useState('All');
	const [searchTerm, setSearchTerm] = useState('');
	const [selectedProject, setSelectedProject] = useState<number | null>(null);

	const filteredProjects = projects.filter((project) => {
		const categoryMatch =
			selectedCategory === 'All' || project.category === selectedCategory;
		const searchMatch =
			project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
			project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
			project.tech.some((tech) =>
				tech.toLowerCase().includes(searchTerm.toLowerCase())
			);
		return categoryMatch && searchMatch;
	});

	const featuredProjects = projects.filter((p) => p.featured);

	return (
		<div className="min-h-screen pt-16">
			{/* Hero Section */}
			<section className="py-20 relative overflow-hidden">
				<div className="absolute inset-0 bg-gradient-to-br from-red-950/30 via-background to-red-900/20"></div>

				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
					<motion.div
						initial={{ opacity: 0, y: 30 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8 }}
						className="text-center mb-16"
					>
						<h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
							<span className="bg-gradient-to-r from-foreground via-red-400 to-red-600 bg-clip-text text-transparent">
								My Portfolio
							</span>
						</h1>
						<p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
							A showcase of projects spanning software engineering, AI/ML, and data
							science. Each project represents a unique challenge solved with modern
							technologies.
						</p>
					</motion.div>

					{/* Search and Filter Controls */}
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6, delay: 0.2 }}
						className="mb-12 space-y-6"
					>
						<div className="flex flex-col md:flex-row gap-4 items-center justify-between">
							<div className="relative flex-1 max-w-md">
								<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
								<Input
									placeholder="Search projects or technologies..."
									value={searchTerm}
									onChange={(e) => setSearchTerm(e.target.value)}
									className="pl-10 bg-input border-red-500/20 focus:border-red-500"
								/>
							</div>

							<div className="flex items-center space-x-2">
								<Filter className="h-4 w-4 text-muted-foreground" />
								<div className="flex flex-wrap gap-2">
									{categories.map((category) => (
										<Button
											key={category}
											size="sm"
											variant={
												selectedCategory === category ? 'default' : 'outline'
											}
											onClick={() => setSelectedCategory(category)}
											className={
												selectedCategory === category
													? 'bg-red-600 hover:bg-red-700 text-white'
													: 'border-red-500/30 text-muted-foreground hover:text-red-400 hover:bg-red-500/10'
											}
										>
											{category}
										</Button>
									))}
								</div>
							</div>
						</div>
					</motion.div>
				</div>
			</section>

			{/* Featured Projects */}
			{selectedCategory === 'All' && (
				<section className="py-16">
					<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
						<motion.h2
							initial={{ opacity: 0, x: -20 }}
							whileInView={{ opacity: 1, x: 0 }}
							transition={{ duration: 0.6 }}
							viewport={{ once: true }}
							className="text-3xl font-bold text-foreground mb-12"
						>
							Featured Projects
						</motion.h2>

						<div className="grid lg:grid-cols-2 gap-8 mb-16">
							{featuredProjects.slice(0, 2).map((project, index) => (
								<motion.div
									key={project.id}
									initial={{ opacity: 0, y: 30 }}
									whileInView={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.6, delay: index * 0.1 }}
									viewport={{ once: true }}
									className="group"
								>
									<Card className="overflow-hidden glass-card border-red-500/20 hover-lift h-full">
										<div className="aspect-video relative overflow-hidden">
											<img
												src={project.image}
												alt={project.title}
												className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
											/>
											<div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
											<div className="absolute top-4 left-4">
												<Badge className="bg-red-600 text-white">Featured</Badge>
											</div>
											<div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex space-x-2">
												<Button
													size="sm"
													variant="secondary"
													className="bg-card/90"
												>
													<Github className="h-4 w-4" />
												</Button>
												<Button
													size="sm"
													variant="secondary"
													className="bg-card/90"
												>
													<ExternalLink className="h-4 w-4" />
												</Button>
											</div>
										</div>

										<CardHeader>
											<div className="flex items-center justify-between">
												<Badge
													variant="outline"
													className="border-red-500/50 text-red-400"
												>
													{project.category}
												</Badge>
												<Code2 className="h-5 w-5 text-red-400" />
											</div>
											<CardTitle className="text-xl text-white group-hover:text-red-400 transition-colors duration-300">
												{project.title}
											</CardTitle>
											<CardDescription className="text-white leading-relaxed">
												{project.longDescription}
											</CardDescription>
										</CardHeader>

										<CardContent>
											<div className="flex flex-wrap gap-2">
												{project.tech.map((tech) => (
													<Badge
														key={tech}
														variant="secondary"
														className="bg-red-500/10 text-white border-red-500/30 text-xs"
													>
														{tech}
													</Badge>
												))}
											</div>
										</CardContent>
									</Card>
								</motion.div>
							))}
						</div>
					</div>
				</section>
			)}

			{/* All Projects Grid */}
			<section className="py-16">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<motion.h2
						initial={{ opacity: 0, x: -20 }}
						whileInView={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.6 }}
						viewport={{ once: true }}
						className="text-3xl font-bold text-foreground mb-12"
					>
						{selectedCategory === 'All'
							? 'All Projects'
							: `${selectedCategory} Projects`}
					</motion.h2>

					<AnimatePresence>
						<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
							{filteredProjects.map((project, index) => (
								<motion.div
									key={project.id}
									layout
									initial={{ opacity: 0, scale: 0.9 }}
									animate={{ opacity: 1, scale: 1 }}
									exit={{ opacity: 0, scale: 0.9 }}
									transition={{ duration: 0.4, delay: index * 0.05 }}
									className="group"
								>
									<Card className="h-full glass-card border-red-500/20 hover-lift transition-all duration-300">
										<CardHeader className="space-y-4">
											<div className="flex items-start justify-between">
												<div className="flex items-center space-x-2">
													<Code2 className="h-6 w-6 text-red-400" />
													<Badge
														variant="outline"
														className="text-xs border-red-500/50 text-red-400"
													>
														{project.category}
													</Badge>
												</div>
												<div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
													<Button
														size="sm"
														variant="ghost"
														className="h-8 w-8 p-0 text-muted-foreground hover:text-red-400"
													>
														<Github className="h-4 w-4" />
													</Button>
													<Button
														size="sm"
														variant="ghost"
														className="h-8 w-8 p-0 text-muted-foreground hover:text-red-400"
													>
														<ExternalLink className="h-4 w-4" />
													</Button>
												</div>
											</div>

											<CardTitle className="text-xl text-white group-hover:text-red-400 transition-colors duration-300">
												{project.title}
											</CardTitle>
											
											<CardDescription className="text-white leading-relaxed">
												{project.description}
											</CardDescription>
										</CardHeader>
										
										<CardContent>
											<div className="flex flex-wrap gap-2">
												{project.tech.slice(0, 4).map((tech) => (
													<Badge
														key={tech}
														variant="secondary"
														className="text-xs bg-red-500/10 text-white border-red-500/30"
													>
														{tech}
													</Badge>
												))}
												{project.tech.length > 4 && (
													<Badge
														variant="secondary"
														className="text-xs bg-muted text-white"
													>
														+{project.tech.length - 4} more
													</Badge>
												)}
											</div>
										</CardContent>
									</Card>
								</motion.div>
							))}
						</div>
					</AnimatePresence>

					{filteredProjects.length === 0 && (
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							className="text-center py-12"
						>
							<Code2 className="h-16 w-16 text-white mx-auto mb-4" />
							<h3 className="text-xl font-semibold text-white mb-2">
								No projects found
							</h3>
							<p className="text-white">
								Try adjusting your search or filter criteria.
							</p>
						</motion.div>
					)}
				</div>
			</section>
		</div>
	);
}