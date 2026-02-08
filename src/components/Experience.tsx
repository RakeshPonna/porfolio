"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";
import styles from "./Experience.module.css";

const experiences = [
    {
        id: 1,
        company: 'RegalRexnord Corporation',
        role: 'IT Software Engineer III',
        period: '04/2021 – Present',
        location: 'Hitech City, Hyderabad',
        achievements: [
            'Developed Native Android and React Native apps for managing equipment and product data.Built responsive web applications using React and Next.js with real-time dashboards.Implemented SSR and SSG in Next.js for improved performance and scalability.Designed REST/JSON API–driven modules for asset and lifecycle management.Created reusable React components and hooks for consistent UI and faster delivery.',
        ],
        technologies: ['React', 'Next.js', 'React Native', 'Android','IOS','MAUI', 'TypeScript', 'REST APIs'],
    },
    {
        id: 2,
        company: 'EffiaSoft Pvt. Ltd',
        role: 'Senior Software Developer',
        period: '10/2019 – 04/2021',
        location: 'Gachibowli, Hyderabad',
        achievements: [
            'Contributed to Just Billing, a full-featured POS & GST billing app with inventory and digital payments',
            'Developed SGS Tax Collection system for road tax, advertisement tax, and asset tax management',
            'Improved performance with optimized data flows and offline/online sync',
            'Built Android applications for POS billing, GST invoicing, and digital payment integrations',
        ],
        technologies: ['Android', 'Java', 'Kotlin', 'SQLite', 'REST APIs'],
    },
    {
        id: 3,
        company: 'Threshold Software Solutions',
        role: 'Sr. Programmer Analyst',
        period: '09/2016 – 10/2019',
        location: 'Jubilee Hills, Hyderabad',
        achievements: [
            'Built Nuronics, a kids learning and pronunciation improvement app with voice recognition',
            'Worked on First-Access, a banking solution for loan surveys, approvals, and disbursements',
            'Created Auto Peepal: Vehicle diagnostic app using BLE/USB OBD dongle',
            'Developed Doctrack: QR-based document scanning & workflow app with kiosk mode',
            'Built Agent D: E-commerce platform and HappyMinds: Selfie video resume platform',
        ],
        technologies: ['Android', 'Kotlin', 'BLE', 'QR Scanning', 'Voice Recognition'],
    },
    {
        id: 4,
        company: 'Cozy Infosystem Pvt Ltd',
        role: 'Associate Software Engineer',
        period: '03/2015 – 09/2016',
        location: 'Kondapur, Hyderabad',
        achievements: [
            'Developed CozyPOS, a popular POS system for retail & restaurant businesses',
            'Worked on CozyReports Retail, an analytics and reporting solution for multi-location retail chains',
            'Developed mobile solutions supporting billing workflows and customer management',
        ],
        technologies: ['Android', 'Java', 'SQLite', 'POS Systems'],
    },
];

export default function Experience() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="experience" className={styles.experience} ref={ref}>
            <div className={styles.container}>
                {/* Section Header */}
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <span className={styles.sectionTag}>Work Experience</span>
                    <h2 className={styles.sectionTitle}>
                        My Professional <span>Journey</span>
                    </h2>
                    <p className={styles.sectionSubtitle}>
                        A timeline of my career progression and the amazing teams I&apos;ve worked with
                    </p>
                </motion.div>

                {/* Timeline */}
                <div className={styles.timeline}>
                    {/* Timeline Line */}
                    <motion.div
                        className={styles.timelineLine}
                        initial={{ scaleY: 0 }}
                        animate={isInView ? { scaleY: 1 } : {}}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                    />

                    {experiences.map((exp, index) => (
                        <motion.div
                            key={exp.id}
                            className={`${styles.timelineItem} ${index % 2 === 0 ? styles.left : styles.right}`}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.3 + index * 0.2 }}
                        >
                            {/* Timeline Dot */}
                            <motion.div
                                className={styles.timelineDot}
                                initial={{ scale: 0 }}
                                animate={isInView ? { scale: 1 } : {}}
                                transition={{ duration: 0.4, delay: 0.4 + index * 0.2 }}
                            >
                                <FaBriefcase />
                            </motion.div>

                            {/* Content Card */}
                            <div className={styles.card}>
                                <div className={styles.cardHeader}>
                                    <div className={styles.headerText}>
                                        <h3 className={styles.role}>{exp.role}</h3>
                                        <span className={styles.company}>{exp.company}</span>
                                    </div>
                                </div>

                                <div className={styles.cardMeta}>
                                    <span className={styles.metaItem}>
                                        <FaCalendarAlt />
                                        {exp.period}
                                    </span>
                                    <span className={styles.metaItem}>
                                        <FaMapMarkerAlt />
                                        {exp.location}
                                    </span>
                                </div>

                                <div className={styles.achievements}>
                                    {exp.achievements.map((achievement, achIndex) => (
                                        <motion.div
                                            key={achIndex}
                                            className={styles.achievement}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                                            transition={{ duration: 0.4, delay: 0.5 + index * 0.2 + achIndex * 0.1 }}
                                        >
                                            <span className={styles.achievementBullet}>•</span>
                                            <span>{achievement}</span>
                                        </motion.div>
                                    ))}
                                </div>

                                <div className={styles.technologies}>
                                    {exp.technologies.map((tech) => (
                                        <span key={tech} className={styles.techTag}>
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Background Decorations */}
            <div className={styles.bgDecor}>
                <div className={styles.glowPurple}></div>
                <div className={styles.glowCyan}></div>
            </div>
        </section>
    );
}
