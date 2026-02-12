import { motion } from "framer-motion";

const skillsData = [
    {
        category: "Programming Languages",
        skills: [
            { name: "C", level: 80 },
            { name: "Python", level: 85 },
            { name: "JavaScript", level: 80 }
        ]
    },
    {
        category: "Web Technologies",
        skills: [
            { name: "React", level: 85 },
            { name: "Node.js", level: 75 },
            { name: "HTML & CSS", level: 90 },
            { name: "Tailwind CSS", level: 85 }
        ]
    },
    {
        category: "Database & Cloud",
        skills: [
            { name: "MySQL", level: 80 },
            { name: "Microsoft Azure", level: 70 },
            { name: "Git & GitHub", level: 85 }
        ]
    },
];

const Skills = () => {
    return (
        <section id="skills" className="py-24 bg-white relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] bg-secondary/5 rounded-full blur-[120px]" />
                <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="max-w-6xl mx-auto"
                >
                    <div className="text-center mb-16">
                        <span className="text-secondary font-semibold tracking-wider uppercase text-sm">My Expertise</span>
                        <h2 className="text-4xl font-bold text-primary mt-2 font-heading">Technical Skills</h2>
                        <div className="w-20 h-1.5 bg-secondary mx-auto mt-4 rounded-full"></div>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {skillsData.map((category, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ y: -8 }}
                                className="glass-card p-8 rounded-2xl border-t-4 border-t-secondary bg-white hover:border-t-accent transition-all group"
                            >
                                <h3 className="text-xl font-bold text-primary mb-6 group-hover:text-secondary transition-colors">
                                    {category.category}
                                </h3>
                                <div className="space-y-6">
                                    {category.skills.map((skill, idx) => (
                                        <div key={idx}>
                                            <div className="flex justify-between mb-2">
                                                <span className="text-text-primary font-medium">{skill.name}</span>
                                                <span className="text-text-secondary text-sm">{skill.level}%</span>
                                            </div>
                                            <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${skill.level}%` }}
                                                    transition={{ duration: 1, delay: 0.2 }}
                                                    className="h-full bg-gradient-to-r from-secondary to-accent rounded-full"
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
