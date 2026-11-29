import { motion } from "framer-motion";
import { Activity, AudioLines, Car, ChartNoAxesCombined, Code2, Database, Github, Mic, RefreshCw, ShieldCheck } from "lucide-react";

const projects = [
    {
        title: "Mood Music Recommender",
        category: "AI/ML & Web Application",
        description: "Detects faces in webcam frames using OpenCV and Haar cascades, converts them to 48 × 48 grayscale images, and uses a CNN trained on FER-2013 to classify seven emotions. The Flask app maps the detected emotion to Spotify playlists.",
        detail: "Reported model accuracy: approximately 78%.",
        stack: ["Python", "TensorFlow", "Keras", "CNN", "OpenCV", "Haar Cascade", "FER-2013", "Flask", "Spotipy", "Spotify API"],
        github: "https://github.com/Abrar9538/mood_based_songs",
        Icon: AudioLines
    },
    {
        title: "Industrial Energy Monitoring & Prediction",
        category: "AI/ML & Time-Series Forecasting",
        status: "Ongoing",
        description: "Forecasts industrial energy consumption from time-series sensor data. The current implementation includes a QI-LSTM model, preprocessing and scaling artifacts, and a custom quantum-inspired Hadamard feature-mixing layer.",
        detail: "A full-stack dashboard is planned for the project demonstration.",
        stack: ["Python", "TensorFlow", "Keras", "LSTM", "Quantum-inspired feature mixing", "Pandas", "Joblib", "Time-series preprocessing"],
        Icon: ChartNoAxesCombined
    },
    {
        title: "PrivacyLens AI",
        category: "Full-Stack Generative AI Hackathon Project",
        description: "Analyzes privacy policies from PDFs, public URLs, or pasted text. It summarizes data collection, storage, third-party sharing, and consent, cites original excerpts, and flags unclear disclosures. It also supports side-by-side comparisons, policy Q&A, and PDF export.",
        detail: "Team contribution: backend development.",
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Python", "FastAPI", "Google Gemini", "PyMuPDF", "Beautiful Soup"],
        Icon: ShieldCheck
    },
    {
        title: "Client Lead Management System",
        category: "Full-Stack Internship Project",
        description: "A mini CRM for managing client leads, with a web interface, server-side functionality, and MySQL database integration.",
        stack: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "MySQL", "Git", "GitHub"],
        Icon: Database
    },
    {
        title: "Second-Hand Car Showroom Website",
        category: "Business Website & Internship Project",
        description: "A website built for a second-hand car showroom during a full-stack web development internship.",
        stack: ["HTML", "CSS", "JavaScript"],
        Icon: Car
    },
    {
        title: "AWAKEN LEGENDS – Mental Health Improvement Website",
        category: "Hackathon Project",
        description: "A mental-wellness website concept with a chatbot, breathing timer, motivational and exercise videos, notes, articles, and games.",
        detail: "Developed and tested as a team.",
        stack: ["HTML", "CSS", "JavaScript", "Chatbot integration"],
        Icon: Activity
    },
    {
        title: "Jarvis – Voice Assistant",
        category: "Python Application",
        description: "A voice assistant that uses speech recognition, text-to-speech, and the OpenAI API to handle spoken commands and generate responses.",
        stack: ["Python", "OpenAI API", "SpeechRecognition", "pyttsx3"],
        Icon: Mic
    },
    {
        title: "Netflix Clone",
        category: "Frontend Practice Project",
        description: "A streaming-platform-inspired interface built to practice frontend layout and user interface implementation.",
        stack: ["HTML", "CSS", "JavaScript"],
        Icon: Code2
    },
    {
        title: "Currency Exchange Application",
        category: "Web Application",
        description: "A web application that converts currencies using exchange-rate data from an API.",
        stack: ["JavaScript", "API integration", "Web development"],
        github: "https://github.com/Abrar9538/Currency_Exchange",
        Icon: RefreshCw
    }
];

const Projects = () => (
    <section id="projects" className="py-24 bg-neutral relative">
        <div className="container mx-auto px-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="max-w-6xl mx-auto"
            >
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-primary font-heading">Projects</h2>
                    <div className="w-20 h-1.5 bg-secondary mx-auto mt-4 rounded-full" />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {projects.map(({ title, category, status, description, detail, stack, github, Icon }) => (
                        <motion.article
                            key={title}
                            whileHover={{ y: -4 }}
                            className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-xl transition-shadow border border-gray-100 flex flex-col"
                        >
                            <div className="flex items-center justify-between gap-4 mb-4">
                                <div className="bg-blue-50 text-secondary rounded-xl p-3">
                                    <Icon size={24} aria-hidden="true" />
                                </div>
                                {status && <span className="rounded-full bg-amber-50 px-3 py-1 text-sm font-semibold text-amber-800">{status}</span>}
                            </div>

                            <p className="text-xs font-bold text-secondary uppercase tracking-wider">{category}</p>
                            <h3 className="text-2xl font-bold text-primary mt-1 mb-3">{title}</h3>
                            <p className="text-text-secondary leading-relaxed">{description}</p>
                            {detail && <p className="text-sm font-medium text-text-primary mt-3">{detail}</p>}

                            <div className="mt-auto pt-6">
                                <ul className="flex flex-wrap gap-2 pt-4 border-t border-gray-100">
                                    {stack.map((technology) => (
                                        <li key={technology} className="px-3 py-1 bg-gray-50 text-text-secondary rounded-lg text-xs font-medium border border-gray-100">
                                            {technology}
                                        </li>
                                    ))}
                                </ul>
                                {github && (
                                    <a href={github} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-secondary">
                                        <Github size={18} aria-hidden="true" /> View on GitHub
                                        <span className="sr-only"> for {title}</span>
                                    </a>
                                )}
                            </div>
                        </motion.article>
                    ))}
                </div>
            </motion.div>
        </div>
    </section>
);

export default Projects;
