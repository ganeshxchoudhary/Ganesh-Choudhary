import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Globe, Cpu, Sparkles } from 'lucide-react';

const About = () => {
    const stats = [
        { icon: <Code2 size={24} />, label: "Full Stack", value: "Developer" },
        { icon: <Globe size={24} />, label: "Web", value: "Technologies" },
        { icon: <Cpu size={24} />, label: "Problem", value: "Solver" },
        { icon: <Sparkles size={24} />, label: "Creative", value: "Thinker" },
    ];

    return (
        <section id="about" className="py-24 md:py-32 bg-white relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-1/4 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl opacity-60 animate-blob" />
            <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-accent/10 rounded-full blur-3xl opacity-60 animate-blob animation-delay-2000" />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-12 space-y-4"
                    >
                        <span className="text-secondary font-black uppercase tracking-widest text-xs">Introduction</span>
                        <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter">
                            About <span className="text-gradient">Me</span>
                        </h2>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="glass-card rounded-[3rem] p-8 md:p-12 text-center"
                    >
                        <div className="space-y-6 text-lg md:text-xl text-slate-600 leading-relaxed font-medium max-w-3xl mx-auto">
                            <p>
                                Hello!, I am <span className="text-slate-900 font-bold">Ganesh Choudhary</span>, an undergraduate student with a strong interest in software development. I am passionate about building efficient, user-focused applications and continuously improving my technical skills. From developing full-stack solutions to refining user interfaces, I approach every project with dedication, curiosity, and a commitment to excellence.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-8 border-t border-slate-100">
                            {stats.map((stat, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: 0.1 * index }}
                                    className="flex flex-col items-center gap-2 group cursor-default"
                                >
                                    <div className="p-3 rounded-full bg-slate-50 text-primary group-hover:scale-110 group-hover:bg-primary/10 transition-all duration-300">
                                        {stat.icon}
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="font-bold text-slate-800 text-lg">{stat.value}</span>
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{stat.label}</span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
