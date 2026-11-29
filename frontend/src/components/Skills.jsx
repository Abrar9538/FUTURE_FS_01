import { motion } from "framer-motion";

const skillsData = [
    {
        category: "Programming Languages",
        skills: ["Python", "C", "C++", "JavaScript (ES6+)", "SQL"]
    },
    {
        category: "Frontend",
        skills: ["HTML5", "CSS3", "React.js", "Tailwind CSS", "Responsive design", "DOM manipulation", "React Hooks (useState, useEffect)"],
        note: "Continuing to build experience with React."
    },
    {
        category: "Backend",
        skills: ["Node.js", "Express.js", "Flask"],
        note: "Currently learning FastAPI, with project exposure through PrivacyLens AI."
    },
    {
        category: "Databases",
        skills: ["MySQL", "Relational databases", "SQL queries", "CRUD operations"]
    },
    {
        category: "AI & Machine Learning",
        skills: ["Machine learning", "Deep learning", "CNNs", "LSTMs", "Time-series forecasting", "Model evaluation", "Cross-validation", "Hyperparameter tuning"]
    },
    {
        category: "AI & ML Libraries",
        skills: ["TensorFlow", "Keras", "Scikit-learn", "OpenCV", "NumPy", "Pandas"]
    },
    {
        category: "NLP & Generative AI",
        skills: ["NLP", "BERT", "mBERT", "XLM-RoBERTa", "IndicBERT", "LLM concepts", "Prompt engineering", "OpenAI API"],
        note: "Currently learning retrieval-augmented generation (RAG) concepts."
    },
    {
        category: "Quantum-Inspired ML",
        skills: ["Quantum-inspired feature mixing and transformations"],
        note: "Project exposure through Industrial Energy Monitoring & Prediction."
    },
    {
        category: "Tools & Platforms",
        skills: ["Git", "GitHub", "VS Code", "Google Colab", "Jupyter Notebook", "Postman", "PowerShell"]
    },
    {
        category: "APIs & Integrations",
        skills: ["REST API concepts and integration", "Spotify API", "OpenAI API", "Currency exchange API integration"]
    },
    {
        category: "Cloud & Deployment",
        skills: ["Microsoft Azure", "Vercel", "Netlify"],
        note: "Learning and exploration."
    },
    {
        category: "Computer Science & Teamwork",
        skills: ["OOP", "Data structures & algorithms", "DBMS", "Operating systems", "Computer networks", "SDLC", "Teamwork"]
    }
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
                        <h2 className="text-4xl font-bold text-primary mt-2 font-heading">Skills & Tech Stack</h2>
                        <div className="w-20 h-1.5 bg-secondary mx-auto mt-4 rounded-full"></div>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {skillsData.map((category) => (
                            <motion.div
                                key={category.category}
                                whileHover={{ y: -8 }}
                                className="glass-card p-8 rounded-2xl border-t-4 border-t-secondary bg-white hover:border-t-accent transition-all group"
                            >
                                <h3 className="text-xl font-bold text-primary mb-6 group-hover:text-secondary transition-colors">
                                    {category.category}
                                </h3>
                                <ul className="flex flex-wrap gap-2">
                                    {category.skills.map((skill) => (
                                        <li key={skill} className="px-3 py-1 bg-gray-50 text-text-secondary rounded-lg text-sm border border-gray-100">
                                            {skill}
                                        </li>
                                    ))}
                                </ul>
                                {category.note && <p className="mt-4 text-sm text-text-secondary">{category.note}</p>}
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
