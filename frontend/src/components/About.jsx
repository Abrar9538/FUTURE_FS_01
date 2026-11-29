import { motion } from "framer-motion";
import { GraduationCap, MapPin, Calendar, Award } from "lucide-react";

const About = () => {
    const education = [
        {
            degree: "B.Tech in Computer Science and Engineering, specializing in AI/ML",
            institution: "Alliance University, Bengaluru",
            year: "2023 – 2027 (expected)",
            score: "7.7 CGPA (6th semester)",
            current: true,
        },
        {
            degree: "12th Grade (PUC)",
            institution: "Dayananda Sagar, Bangalore",
            year: "2023",
            score: "86.66%",
            current: false,
        },
        {
            degree: "10th Grade (SSLC)",
            institution: "ST. THOMAS, Bangalore",
            year: "2021",
            score: "92.32%",
            current: false,
        }
    ];

    return (
        <section id="about" className="py-24 bg-neutral relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="max-w-6xl mx-auto"
                >
                    <div className="text-center mb-16">
                        <span className="text-secondary font-semibold tracking-wider uppercase text-sm">My Background</span>
                        <h2 className="text-4xl font-bold text-primary mt-2 font-heading">About Me</h2>
                        <div className="w-20 h-1.5 bg-secondary mx-auto mt-4 rounded-full"></div>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-16 items-start">
                        {/* Personal Info & Stats */}
                        <div className="space-y-8">
                            <div className="glass-card p-8 rounded-2xl relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-8 opacity-5">
                                    <Code2 size={120} />
                                </div>
                                <h3 className="text-2xl font-bold text-primary mb-4">Who am I?</h3>
                                <p className="text-text-secondary leading-relaxed text-lg mb-6">
                                    I’m a B.Tech Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at Alliance University in Bengaluru.
                                </p>
                                <p className="text-text-secondary leading-relaxed text-lg">
                                    I build practical software across full-stack web development, backend systems, machine learning, deep learning, natural language processing, and AI integrations. I’m interested in building software and AI-enabled products for real-world use.
                                </p>

                                <div className="grid grid-cols-2 gap-4 mt-8">
                                    <div className="p-4 bg-blue-50/50 rounded-xl border border-blue-100">
                                        <div className="flex items-center gap-2 mb-2">
                                            <MapPin className="text-secondary" size={18} />
                                            <h4 className="font-bold text-primary text-sm">Location</h4>
                                        </div>
                                        <p className="text-text-secondary font-medium">Bangalore, India</p>
                                    </div>
                                    <div className="p-4 bg-cyan-50/50 rounded-xl border border-cyan-100">
                                        <div className="flex items-center gap-2 mb-2">
                                            <GraduationCap className="text-accent" size={18} />
                                            <h4 className="font-bold text-primary text-sm">Degree</h4>
                                        </div>
                                        <p className="text-text-secondary font-medium">B.Tech CSE (AI/ML)</p>
                                    </div>
                                </div>
                            </div>

                        </div>

                        {/* Education Timeline */}
                        <section id="education" aria-labelledby="education-heading" className="relative">
                            <h3 id="education-heading" className="text-2xl font-bold text-primary mb-8 flex items-center gap-3">
                                <span className="p-2 bg-secondary/10 rounded-lg text-secondary"><GraduationCap size={24} /></span>
                                Education
                            </h3>

                            <div className="pl-6 border-l-2 border-gray-200 space-y-12">
                                {education.map((edu, index) => (
                                    <div key={index} className="relative group">
                                        {/* Timeline Dot */}
                                        <span className={`absolute -left-[31px] top-1 h-4 w-4 rounded-full border-2 border-white shadow-sm ${edu.current ? 'bg-secondary ring-4 ring-secondary/20' : 'bg-gray-300'}`}></span>

                                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 group-hover:shadow-md transition-shadow">
                                            {edu.current && (
                                                <span className="inline-block mb-2 text-xs font-bold text-secondary bg-secondary/10 px-2 py-1 rounded-full">
                                                    Current
                                                </span>
                                            )}
                                            <h4 className="text-lg font-bold text-primary">{edu.institution}</h4>
                                            <p className="text-secondary font-medium mb-2">{edu.degree}</p>

                                            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-text-secondary mt-3">
                                                <span className="flex items-center gap-1"><Calendar size={14} /> {edu.year}</span>
                                                <span className="flex items-center gap-1"><Award size={14} /> {edu.score}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
import { Code2 } from "lucide-react"; // Import for decorative icon

export default About;
