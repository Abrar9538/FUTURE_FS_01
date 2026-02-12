import { motion } from "framer-motion";
import { Award, Trophy, Code, Briefcase, Download } from "lucide-react";

const certifications = [
    {
        title: "Microsoft Azure AI-900",
        issuer: "Microsoft",
        year: "2025",
        icon: <Award className="text-white" size={24} />,
        color: "bg-blue-500"
    },
    {
        title: "Alliance Hackathon Participant",
        issuer: "Alliance University",
        year: "2024",
        icon: <Trophy className="text-white" size={24} />,
        color: "bg-amber-500"
    },
    {
        title: "AI Project Experience",
        issuer: "Infosys",
        year: "Real-world Project",
        icon: <Code className="text-white" size={24} />,
        color: "bg-indigo-500"
    },
    {
        title: "Internship Exposure",
        issuer: "Infosys",
        year: "Professional Experience",
        icon: <Briefcase className="text-white" size={24} />,
        color: "bg-cyan-500"
    }
];

const Certifications = () => {
    return (
        <section id="certifications" className="py-24 bg-white relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="max-w-5xl mx-auto"
                >
                    <div className="text-center mb-16">
                        <span className="text-secondary font-semibold tracking-wider uppercase text-sm">Achievements</span>
                        <h2 className="text-4xl font-bold text-primary mt-2 font-heading">Certifications & Awards</h2>
                        <div className="w-20 h-1.5 bg-secondary mx-auto mt-4 rounded-full"></div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        {certifications.map((cert, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ scale: 1.02 }}
                                className="glass-card p-6 rounded-2xl flex items-center gap-6 group hover:border-secondary/30 transition-colors"
                            >
                                <div className={`w-16 h-16 rounded-2xl ${cert.color} flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform`}>
                                    {cert.icon}
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-primary">{cert.title}</h3>
                                    <p className="text-secondary font-medium">{cert.issuer}</p>
                                    <p className="text-sm text-text-secondary mt-1">{cert.year}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Resume Download CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="mt-20 text-center"
                    >
                        <div className="inline-flex flex-col items-center">
                            <p className="text-text-secondary mb-6 text-lg">Interested in learning more about my experience?</p>
                            <a
                                href="/resume.pdf" // Placeholder path for now
                                className="group relative px-8 py-4 bg-primary text-white rounded-full font-semibold overflow-hidden shadow-xl shadow-primary/20 hover:shadow-2xl transition-all hover:-translate-y-1"
                            >
                                <span className="relative z-10 flex items-center gap-3">
                                    <Download size={20} /> Download Resume
                                </span>
                                <div className="absolute inset-0 bg-secondary transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
                            </a>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Certifications;
