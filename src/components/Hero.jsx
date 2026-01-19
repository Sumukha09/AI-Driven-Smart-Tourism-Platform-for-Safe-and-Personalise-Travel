import React from 'react';
import Button from './UI/Button';
import { Download, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ScrambleText from './UI/ScrambleText';
import { motion } from 'framer-motion';

const Hero = () => {
    const navigate = useNavigate();

    return (
        <section id="home" className="relative w-full min-h-screen flex flex-col justify-center items-center pt-28 md:pt-24 pb-20 overflow-hidden bg-background">
            {/* Decorative Background Text */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[18vw] md:text-[20vw] font-bold text-transparent opacity-5 pointer-events-none select-none uppercase tracking-tighter leading-none"
                style={{ WebkitTextStroke: '2px #333333' }}>
                Travel
            </div>

            {/* Main Content */}
            <div className="relative z-10 text-center max-w-6xl mx-auto px-4 flex flex-col items-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="inline-flex items-center gap-2 mb-6 px-3 py-1 bg-primary/5 border border-primary/10 rounded-full"
                >
                    <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-primary/60">AI-Powered Travel</span>
                </motion.div>

                <h1 className="text-4xl md:text-6xl lg:text-8xl font-black uppercase text-primary leading-[1] tracking-tight mb-8">
                    <div className="flex flex-col items-center">
                        <ScrambleText
                            text="Plan Safer,"
                            delay={200}
                            duration={700}
                            className="block"
                        />
                        <span className="relative inline-block mt-1">
                            <ScrambleText
                                text="Smarter"
                                delay={900}
                                duration={700}
                                className="relative z-10"
                            />
                            {/* Decorative underline appearing after text */}
                            <motion.svg
                                initial={{ opacity: 0, scaleX: 0 }}
                                animate={{ opacity: 1, scaleX: 1 }}
                                transition={{ delay: 1.6, duration: 0.8 }}
                                className="absolute w-full h-3 -bottom-1 left-0 text-primary/20 origin-left"
                                viewBox="0 0 100 10"
                                preserveAspectRatio="none"
                            >
                                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="none" />
                            </motion.svg>
                        </span>
                        <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-b from-primary to-primary/60">
                            <ScrambleText
                                text="Trips with AI"
                                delay={1600}
                                duration={900}
                            />
                        </span>
                    </div>
                </h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2.2, duration: 0.8 }}
                    className="text-lg md:text-xl text-primary/70 max-w-2xl mx-auto mb-8 leading-relaxed font-medium"
                >
                    Personalized itineraries, real-time safety insights, and budget-aware travel planning all in one platform.
                </motion.p>

                <motion.ul
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2.5, duration: 0.8 }}
                    className="text-left inline-block mb-10 space-y-2 text-primary/80 font-medium"
                >
                    <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/60"></span>
                        AI Generated day-wise travel plans
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/60"></span>
                        Location-based safety recommendations
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/60"></span>
                        Budget-friendly, personalized experiences
                    </li>
                </motion.ul>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2.8, duration: 0.8 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-6"
                >
                    <Button variant="primary" className="h-auto min-h-14 md:h-16 py-4 px-6 md:px-10 text-base md:text-lg shadow-xl shadow-primary/20 whitespace-normal text-center" onClick={() => navigate('/login')}>
                        Start Planning Your Trip <ArrowRight className="ml-2 shrink-0" />
                    </Button>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
