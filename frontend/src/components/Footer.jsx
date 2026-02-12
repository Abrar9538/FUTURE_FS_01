import { Code2, Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-primary text-white py-12 border-t border-slate-800">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    {/* Brand */}
                    <div className="flex items-center gap-2">
                        <div className="p-2 bg-secondary/10 rounded-lg text-secondary">
                            <Code2 size={24} />
                        </div>
                        <span className="text-xl font-bold">Abrar<span className="text-secondary">.dev</span></span>
                    </div>

                    {/* Copyright */}
                    <p className="text-slate-400 text-sm">
                        © {new Date().getFullYear()} Abrarulhaq. All rights reserved.
                    </p>

                    {/* Socials */}
                    <div className="flex gap-4">
                        <a href="https://github.com/Abrar9538" target="_blank" className="text-slate-400 hover:text-white transition-colors"><Github size={20} /></a>
                        <a href="https://linkedin.com/in/abrar-ulhaq-a9131130b" target="_blank" className="text-slate-400 hover:text-blue-400 transition-colors"><Linkedin size={20} /></a>
                        <a href="mailto:abrarulhaq9538@gmail.com" className="text-slate-400 hover:text-red-400 transition-colors"><Mail size={20} /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
