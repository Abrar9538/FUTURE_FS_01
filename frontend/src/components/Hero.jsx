import { motion } from "framer-motion";
import { Link } from "react-scroll";
import { ArrowRight, Github, Linkedin, Mail, Code2 } from "lucide-react";

const Hero = () => {
    return (
        <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-neutral pt-20">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[100px]" />
                <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-accent/10 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
                {/* Left Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center md:text-left"
                >
                    <span className="inline-block py-2 px-4 rounded-full bg-white border border-gray-100 text-primary text-sm font-semibold mb-6 shadow-sm">
                        👋 Welcome to my portfolio
                    </span>
                    <h1 className="text-4xl md:text-6xl font-bold text-primary leading-tight mb-6 font-heading">
                        Hi, I'm <span className="gradient-text">Abrarulhaq</span>
                    </h1>
                    <h2 className="text-xl md:text-2xl text-text-secondary font-medium mb-8">
                        Software Development · AI/ML · Full-Stack Web Development
                    </h2>
                    <p className="text-text-secondary text-lg mb-8 leading-relaxed max-w-lg mx-auto md:mx-0">
                        I’m a B.Tech Computer Science and Engineering student at Alliance University, building web applications, backend systems, and AI projects.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                        <Link
                            to="projects"
                            smooth={true}
                            duration={500}
                            offset={-80}
                            className="px-8 py-3.5 rounded-full bg-primary text-white font-semibold hover:bg-slate-800 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-primary/20 hover:shadow-xl hover:scale-105"
                        >
                            View Projects <ArrowRight size={20} />
                        </Link>
                        <Link
                            to="contact"
                            smooth={true}
                            duration={500}
                            offset={-80}
                            className="px-8 py-3.5 rounded-full bg-white text-text-primary border border-gray-200 font-semibold hover:border-secondary/50 hover:bg-blue-50/50 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm hover:shadow-md"
                        >
                            Contact Me
                        </Link>
                    </div>

                    <div className="mt-12 flex gap-6 justify-center md:justify-start">
                        <a href="https://github.com/Abrar9538" target="_blank" className="text-text-secondary hover:text-primary transition-colors"><Github size={24} /></a>
                        <a href="https://linkedin.com/in/abrar-ulhaq-a9131130b" target="_blank" className="text-text-secondary hover:text-blue-700 transition-colors"><Linkedin size={24} /></a>
                        <a href="mailto:abrarulhaq9538@gmail.com" className="text-text-secondary hover:text-red-500 transition-colors"><Mail size={24} /></a>
                    </div>
                </motion.div>

                {/* Right Image/Illustration */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="relative hidden md:block"
                >
                    <div className="relative w-96 h-96 mx-auto">
                        <div className="absolute inset-0 bg-gradient-to-tr from-secondary/20 to-accent/20 rounded-[2rem] rotate-6 transform transition-transform hover:rotate-3"></div>
                        <div className="absolute inset-0 bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-white/50 flex items-center justify-center z-10 relative">
                            {/* Placeholder for specific image if available, else decorative */}
                            <div className="w-full h-full bg-gradient-to-br from-slate-50 to-slate-100 flex flex-col items-center justify-center">
                                <span className="text-6xl mb-4">👨💻</span>
                                <div className="space-y-2 w-3/4">
                                    <div className="h-2 bg-gray-200 rounded animate-pulse w-full"></div>
                                    <div className="h-2 bg-gray-200 rounded animate-pulse w-5/6"></div>
                                    <div className="h-2 bg-gray-200 rounded animate-pulse w-4/6"></div>
                                </div>
                            </div>
                        </div>

                        {/* Floating Cards */}
                        <motion.div
                            animate={{ y: [0, -15, 0] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                            className="absolute -right-8 top-12 glass-card p-4 rounded-xl flex items-center gap-3 z-20"
                        >
                            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600">
                                <Code2 size={20} />
                            </div>
                            <div>
                                <p className="font-bold text-sm text-primary">Full Stack</p>
                                <p className="text-xs text-text-secondary">React & Node.js</p>
                            </div>
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, 15, 0] }}
                            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                            className="absolute -left-12 bottom-16 glass-card p-4 rounded-xl flex items-center gap-3 z-20"
                        >
                            <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center text-green-600">
                                <div className="text-lg">🤖</div>
                            </div>
                            <div>
                                <p className="font-bold text-sm text-primary">AI & ML</p>
                                <p className="text-xs text-text-secondary">Python & Azure</p>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
