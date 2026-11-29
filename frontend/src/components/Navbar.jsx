import { useState, useEffect } from "react";
import { Menu, X, Code2, Github, Linkedin, Mail, FileText } from "lucide-react";
import { Link } from "react-scroll";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const menuItems = [
        { name: "Home", to: "home" },
        { name: "About", to: "about" },
        { name: "Skills", to: "skills" },
        { name: "Projects", to: "projects" },
        { name: "Experience", to: "experience" },
        { name: "Contact", to: "contact" },
    ];

    return (
        <nav
            className={`fixed w-full z-50 transition-all duration-300 border-b ${scrolled
                    ? "bg-white/70 backdrop-blur-md border-white/20 shadow-sm py-3"
                    : "bg-transparent border-transparent py-5"
                }`}
        >
            <div className="container mx-auto px-6 flex justify-between items-center">
                <Link
                    to="home"
                    smooth={true}
                    duration={500}
                    className="cursor-pointer flex items-center gap-2 group"
                >
                    <div className="p-2 rounded-xl bg-gradient-to-tr from-primary to-secondary text-white group-hover:shadow-lg transition-all duration-300">
                        <Code2 size={24} />
                    </div>
                    <span className="text-xl font-bold text-primary tracking-tight">
                        Abrar<span className="text-secondary">.dev</span>
                    </span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-4 lg:gap-8">
                    {menuItems.map((item) => (
                        <Link
                            key={item.name}
                            to={item.to}
                            smooth={true}
                            duration={500}
                            offset={-80}
                            className="text-sm font-medium text-text-secondary hover:text-secondary transition-colors cursor-pointer relative group"
                        >
                            {item.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary transition-all group-hover:w-full"></span>
                        </Link>
                    ))}

                    <div className="h-6 w-px bg-gray-200 mx-2"></div>

                    <div className="flex items-center gap-3">
                        <a
                            href="https://github.com/Abrar9538"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-lg text-text-secondary hover:text-primary hover:bg-gray-100 transition-all"
                            aria-label="GitHub"
                        >
                            <Github size={20} />
                        </a>
                        <a
                            href="https://linkedin.com/in/abrar-ulhaq-a9131130b"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-lg text-text-secondary hover:text-blue-700 hover:bg-blue-50 transition-all"
                            aria-label="LinkedIn"
                        >
                            <Linkedin size={20} />
                        </a>
                        {/* Resume Button */}
                        <a
                            href={`${import.meta.env.BASE_URL}Abrarulhaq_ATS_Resume.pdf`}
                            download
                            className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-white text-sm font-medium hover:bg-slate-800 transition-colors shadow-lg shadow-primary/20"
                        >
                            <FileText size={16} />
                            Resume
                        </a>
                    </div>
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden">
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="p-2 text-text-primary hover:bg-gray-100 rounded-lg transition-colors focus:outline-none"
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white/95 backdrop-blur-xl border-b border-gray-100 overflow-hidden"
                    >
                        <div className="flex flex-col p-6 gap-4">
                            {menuItems.map((item) => (
                                <Link
                                    key={item.name}
                                    to={item.to}
                                    smooth={true}
                                    duration={500}
                                    offset={-80}
                                    onClick={() => setIsOpen(false)}
                                    className="p-3 rounded-lg hover:bg-gray-50 text-text-primary font-medium transition-colors"
                                >
                                    {item.name}
                                </Link>
                            ))}
                            <div className="h-px bg-gray-100 my-2"></div>
                            <div className="flex justify-center gap-6">
                                <a href="https://github.com/Abrar9538" target="_blank" className="p-2 text-text-secondary hover:text-primary"><Github size={24} /></a>
                                <a href="https://linkedin.com/in/abrar-ulhaq-a9131130b" target="_blank" className="p-2 text-text-secondary hover:text-blue-700"><Linkedin size={24} /></a>
                                <a href="mailto:abrarulhaq9538@gmail.com" className="p-2 text-text-secondary hover:text-red-500"><Mail size={24} /></a>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
