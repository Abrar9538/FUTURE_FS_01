import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin, Code } from "lucide-react";

const profiles = [
    { name: "GitHub", url: "https://github.com/Abrar9538", Icon: Github },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/abrar-ul-haq-a9131130b/", Icon: Linkedin },
    { name: "LeetCode", url: "https://leetcode.com/u/Abrar9538/", Icon: Code }
];

const Contact = () => (
    <section id="contact" className="py-24 bg-neutral relative">
        <div className="container mx-auto px-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="max-w-5xl mx-auto"
            >
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-primary font-heading">Contact Me</h2>
                    <div className="w-20 h-1.5 bg-secondary mx-auto mt-4 rounded-full" />
                    <p className="mt-6 text-text-secondary text-lg">
                        I’m open to internships and full-time opportunities in software development, full-stack web development, and AI/ML.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                    <a href="mailto:abrarulhaq9538@gmail.com" className="glass-card p-5 rounded-xl block">
                        <Mail size={22} className="text-secondary mb-3" aria-hidden="true" />
                        <p className="text-sm text-text-secondary">Email</p>
                        <p className="font-semibold text-primary break-all">abrarulhaq9538@gmail.com</p>
                    </a>
                    <a href="tel:+919538107630" className="glass-card p-5 rounded-xl block">
                        <Phone size={22} className="text-green-600 mb-3" aria-hidden="true" />
                        <p className="text-sm text-text-secondary">Phone</p>
                        <p className="font-semibold text-primary">+91 9538107630</p>
                    </a>
                    <div className="glass-card p-5 rounded-xl">
                        <MapPin size={22} className="text-purple-600 mb-3" aria-hidden="true" />
                        <p className="text-sm text-text-secondary">Location</p>
                        <p className="font-semibold text-primary">Bengaluru, India</p>
                    </div>
                </div>

                <ul className="flex flex-wrap justify-center gap-3 mt-8">
                    {profiles.map(({ name, url, Icon }) => (
                        <li key={name}>
                            <a href={url} target="_blank" rel="noopener noreferrer" className="glass-card inline-flex items-center gap-2 px-4 py-2 rounded-full font-medium text-primary hover:text-secondary">
                                <Icon size={18} aria-hidden="true" />
                                {name}
                            </a>
                        </li>
                    ))}
                </ul>
            </motion.div>
        </div>
    </section>
);

export default Contact;
