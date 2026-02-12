import { motion } from "framer-motion";
import { Github, ExternalLink, Code2, Cpu, Database, Brain } from "lucide-react";

const projects = [
    {
        title: "Netflix Clone",
        category: "Frontend Development",
        description: "A high-fidelity clone of the Netflix UI featuring a responsive design, dynamic content rendering, and smooth animations mimicking the original platform.",
        techStack: ["React", "CSS", "JavaScript", "TMDB API"],
        image: "/assets/netflix.png", // Using the uploaded image
        icon: <Code2 size={24} />,
        links: {
            live: "#",
            github: "#"
        }
    },
    {
        title: "Mental Health Improvement",
        category: "Full Stack Web App",
        description: "A comprehensive platform designed to support mental well-being through resource sharing, tracking tools, and community features.",
        techStack: ["React", "Node.js", "MySQL", "Express"],
        image: null, // Placeholder or pattern
        icon: <Database size={24} />,
        links: {
            live: "#",
            github: "#"
        }
    },
    {
        title: "AI Assistant Jarvis",
        category: "Artificial Intelligence",
        description: "A voice-activated personal assistant capable of performing system tasks, web searches, and conversational interactions using OpenAI's API.",
        techStack: ["Python", "OpenAI API", "Speech Recognition"],
        image: null,
        icon: <Brain size={24} />,
        links: {
            github: "#"
        }
    },
    {
        title: "Song Recommendation System",
        category: "Machine Learning",
        description: "An intelligent system that detects user mood via computer vision and recommends personalized playlists using deep learning models.",
        techStack: ["TensorFlow", "OpenCV", "Python", "Keras"],
        image: null,
        icon: <Cpu size={24} />,
        links: {
            github: "#"
        }
    }
];

const Projects = () => {
    return (
        <section id="projects" className="py-24 bg-neutral relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="max-w-6xl mx-auto"
                >
                    <div className="text-center mb-16">
                        <span className="text-secondary font-semibold tracking-wider uppercase text-sm">Portfolio</span>
                        <h2 className="text-4xl font-bold text-primary mt-2 font-heading">Featured Projects</h2>
                        <div className="w-20 h-1.5 bg-secondary mx-auto mt-4 rounded-full"></div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {projects.map((project, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ y: -5 }}
                                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col"
                            >
                                {/* Image / Header Area */}
                                <div className="h-48 bg-slate-100 relative overflow-hidden flex items-center justify-center">
                                    {project.image ? (
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                                        />
                                    ) : (
                                        <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-gray-300">
                                            {project.icon && <div className="text-gray-300 scale-150 opacity-20 transform">{project.icon}</div>}
                                            <span className="sr-only">No Image</span>
                                        </div>
                                    )}
                                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-lg text-primary shadow-sm">
                                        {project.icon}
                                    </div>

                                    {/* Overlay on hover */}
                                    <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                                        {project.links.live && (
                                            <a href={project.links.live} className="p-3 bg-white rounded-full text-primary hover:text-secondary transition-colors" title="View Live">
                                                <ExternalLink size={20} />
                                            </a>
                                        )}
                                        {project.links.github && (
                                            <a href={project.links.github} className="p-3 bg-white rounded-full text-primary hover:text-secondary transition-colors" title="View Code">
                                                <Github size={20} />
                                            </a>
                                        )}
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-8 flex flex-col flex-grow">
                                    <div className="mb-4">
                                        <span className="text-xs font-bold text-secondary uppercase tracking-wider">{project.category}</span>
                                        <h3 className="text-2xl font-bold text-primary mt-1 group-hover:text-secondary transition-colors">{project.title}</h3>
                                    </div>

                                    <p className="text-text-secondary mb-6 leading-relaxed flex-grow">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2 pt-6 border-t border-gray-100">
                                        {project.techStack.map((tech, idx) => (
                                            <span key={idx} className="px-3 py-1 bg-gray-50 text-text-secondary rounded-lg text-xs font-medium border border-gray-100">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
