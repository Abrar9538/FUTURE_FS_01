import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Github, Linkedin, Code } from "lucide-react";

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });
    const [status, setStatus] = useState("");

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("sending");

        try {
            const response = await fetch("http://localhost:5000/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setStatus("success");
                setFormData({ name: "", email: "", message: "" });
            } else {
                setStatus("error");
            }
        } catch (error) {
            console.error(error);
            setStatus("error");
        }
    };

    return (
        <section id="contact" className="py-24 bg-neutral relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="max-w-5xl mx-auto"
                >
                    <div className="text-center mb-16">
                        <span className="text-secondary font-semibold tracking-wider uppercase text-sm">Get in Touch</span>
                        <h2 className="text-4xl font-bold text-primary mt-2 font-heading">Contact Me</h2>
                        <div className="w-20 h-1.5 bg-secondary mx-auto mt-4 rounded-full"></div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12">
                        {/* Contact Info */}
                        <div className="space-y-8">
                            <h3 className="text-2xl font-bold text-primary">Let's Connect</h3>
                            <p className="text-text-secondary text-lg leading-relaxed">
                                I'm currently looking for internships and full-time opportunities in Full-Stack Development and AI.
                                Whether you have a question or just want to say hi, I'll try my best to get back to you!
                            </p>

                            <div className="space-y-6">
                                <a href="mailto:abrarulhaq9538@gmail.com" className="glass-card p-6 rounded-xl flex items-center gap-4 hover:border-secondary/50 transition-colors group">
                                    <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                                        <Mail size={24} />
                                    </div>
                                    <div>
                                        <p className="text-sm text-text-secondary font-medium">Email</p>
                                        <p className="text-lg font-semibold text-primary">abrarulhaq9538@gmail.com</p>
                                    </div>
                                </a>

                                <a href="tel:+919538107630" className="glass-card p-6 rounded-xl flex items-center gap-4 hover:border-secondary/50 transition-colors group">
                                    <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-600 group-hover:scale-110 transition-transform">
                                        <Phone size={24} />
                                    </div>
                                    <div>
                                        <p className="text-sm text-text-secondary font-medium">Phone</p>
                                        <p className="text-lg font-semibold text-primary">+91 9538107630</p>
                                    </div>
                                </a>

                                <div className="glass-card p-6 rounded-xl flex items-center gap-4 hover:border-secondary/50 transition-colors group">
                                    <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center text-purple-600 group-hover:scale-110 transition-transform">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <p className="text-sm text-text-secondary font-medium">Location</p>
                                        <p className="text-lg font-semibold text-primary">Bangalore, India</p>
                                    </div>
                                </div>
                            </div>

                            {/* Social Links */}
                            <div className="flex gap-4 pt-4">
                                <a href="https://github.com/Abrar9538" target="_blank" className="p-3 bg-white rounded-full text-text-secondary hover:text-primary hover:shadow-md transition-all border border-gray-100"><Github size={24} /></a>
                                <a href="https://linkedin.com/in/abrar-ulhaq-a9131130b" target="_blank" className="p-3 bg-white rounded-full text-text-secondary hover:text-blue-700 hover:shadow-md transition-all border border-gray-100"><Linkedin size={24} /></a>
                                <a href="https://leetcode.com/u/Abrar9538/" target="_blank" className="p-3 bg-white rounded-full text-text-secondary hover:text-orange-500 hover:shadow-md transition-all border border-gray-100" title="LeetCode"><Code size={24} /></a>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="glass-card p-8 rounded-2xl">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-text-secondary mb-2">Your Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all"
                                        placeholder="John Doe"
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-text-secondary mb-2">Your Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all"
                                        placeholder="john@example.com"
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-text-secondary mb-2">Message</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        rows="4"
                                        className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all resize-none"
                                        placeholder="Hi, I'd like to discuss a project..."
                                        required
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    disabled={status === "sending"}
                                    className="w-full py-4 bg-primary text-white rounded-lg font-semibold hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-primary/20 disabled:opacity-70"
                                >
                                    {status === "sending" ? "Sending..." : <><Send size={20} /> Send Message</>}
                                </button>
                                {status === "success" && <p className="text-green-600 text-center font-medium">Message sent successfully!</p>}
                                {status === "error" && <p className="text-red-600 text-center font-medium">Something went wrong. Please try again.</p>}
                            </form>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
