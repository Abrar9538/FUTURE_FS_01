import { motion } from "framer-motion";

const internships = [
    {
        organization: "Infosys Springboard",
        role: "AI/ML Intern",
        dates: "10 August 2025 – November 2025",
        description: "Collaborated with a project team on the Mood Music Recommender, using TensorFlow and OpenCV for facial emotion recognition."
    },
    {
        organization: "Future Interns",
        role: "Full-Stack Web Development Intern",
        dates: "January 2025",
        description: "Worked on a portfolio website, a client lead management system (mini CRM), and a second-hand car showroom website. Used HTML, CSS, JavaScript, Node.js, Express.js, and MySQL."
    }
];

const Experience = () => (
    <section id="experience" className="py-24 bg-white relative">
        <div className="container mx-auto px-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="max-w-5xl mx-auto"
            >
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-primary font-heading">Experience</h2>
                    <div className="w-20 h-1.5 bg-secondary mx-auto mt-4 rounded-full" />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {internships.map(({ organization, role, dates, description }) => (
                        <article key={organization} className="glass-card p-6 sm:p-8 rounded-2xl border border-gray-100">
                            <p className="text-sm font-medium text-text-secondary mb-2">{dates}</p>
                            <h3 className="text-xl font-bold text-primary">{role}</h3>
                            <p className="mt-1 font-medium text-secondary">{organization}</p>
                            <p className="mt-4 text-text-secondary leading-relaxed">{description}</p>
                        </article>
                    ))}
                </div>
            </motion.div>
        </div>
    </section>
);

export default Experience;
