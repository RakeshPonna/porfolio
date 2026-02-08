"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FaMobile, FaReact, FaServer } from "react-icons/fa";
import { HiCode, HiColorSwatch, HiChip } from "react-icons/hi";
import styles from "./Services.module.css";

const services = [
    {
        id: 1,
        icon: FaMobile,
        secondaryIcon: HiChip,
        title: "Mobile Development",
        description:
            "Creating high-performance native and cross-platform mobile applications for iOS and Android. From concept to deployment, I build seamless mobile experiences that users love.",
        features: [
            "Native Android Development",
            "React Native Cross-Platform",
            "Mobile UI/UX Design",
            "App Store Deployment",
            "Performance Optimization",
        ],
        gradient: "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
    },
    {
        id: 2,
        icon: FaReact,
        secondaryIcon: HiCode,
        title: "React & Next.js Web Apps",
        description:
            "Building modern, responsive web applications using React and Next.js. From static sites to complex web apps, I create fast, SEO-friendly, and scalable web solutions.",
        features: [
            "React.js Development",
            "Next.js Applications",
            "TypeScript Integration",
            "SSR & SSG Implementation",
            "Responsive Design",
            "Performance Optimization",
        ],
        gradient: "linear-gradient(135deg, #10b981 0%, #3b82f6 100%)",
    },
    {
        id: 3,
        icon: FaServer,
        secondaryIcon: HiCode,
        title: "Backend Services",
        description:
            "Developing robust backend services and APIs to power your applications. From RESTful APIs to real-time services, I build scalable server-side solutions.",
        features: [
            "Node.js Backend Development",
            "RESTful API Design",
            "GraphQL Services",
            "Database Integration",
            "Authentication & Security",
            "Cloud Deployment",
        ],
        gradient: "linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)",
    },
];

export default function Services() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="services" className={styles.services} ref={ref}>
            <div className={styles.container}>
                {/* Section Header */}
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <span className={styles.sectionTag} aria-hidden="true">Services</span>
                    <h2 className={styles.sectionTitle}>
                        <span className={styles.srOnly}>Services - </span>
                        What I <span>Offer</span>
                    </h2>
                    <p className={styles.sectionSubtitle}>
                        Transform your ideas into reality with my diverse range of professional services
                    </p>
                </motion.div>

                {/* Services Grid */}
                <div className={styles.grid}>
                    {services.map((service, index) => (
                        <motion.div
                            key={service.id}
                            className={styles.card}
                            initial={{ opacity: 0, y: 40 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
                            whileHover={{ y: -8 }}
                        >
                            {/* Card Glow */}
                            <div
                                className={styles.cardGlow}
                                style={{ background: service.gradient }}
                            />

                            {/* Icon */}
                            <div className={styles.iconWrapper}>
                                <div
                                    className={styles.iconBg}
                                    style={{ background: service.gradient }}
                                />
                                <service.icon className={styles.icon} />
                            </div>

                            {/* Content */}
                            <h3 className={styles.cardTitle}>{service.title}</h3>
                            <p className={styles.cardDescription}>{service.description}</p>

                            {/* Features */}
                            <ul className={styles.features}>
                                {service.features.map((feature) => (
                                    <li key={feature} className={styles.featureItem}>
                                        <span className={styles.featureCheck}>✓</span>
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            {/* CTA Button */}
                            <motion.a
                                href="#contact"
                                className={styles.ctaBtn}
                                style={{ background: service.gradient }}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                Get Started
                            </motion.a>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Background Decorations */}
            <div className={styles.bgDecor}>
                <div className={styles.glowPurple}></div>
                <div className={styles.glowPink}></div>
            </div>
        </section>
    );
}
