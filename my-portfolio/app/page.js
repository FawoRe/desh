'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import projectsData from './projects.json';
import Link from 'next/link';

// Настройки для кинематографичных переходов
const transition = { duration: 1.6, ease: [0.19, 1, 0.22, 1] };

export default function Portfolio() {
    // 1. ЛОГИКА КАСТОМНОГО МАГНИТНОГО КУРСОРA
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [cursorText, setCursorText] = useState("");
    const [isHoveringLink, setIsHoveringLink] = useState(false);

    useEffect(() => {
        const updateMouse = (e) => setMousePosition({ x: e.clientX, y: e.clientY });
        window.addEventListener('mousemove', updateMouse);
        return () => window.removeEventListener('mousemove', updateMouse);
    }, []);

    // 2. ЭФФЕКТЫ РАСКРЫТИЯ ТЕКСТА (Variants)
    const sentence = {
        hidden: { opacity: 1 },
        visible: {
            opacity: 1,
            transition: { delay: 0.5, staggerChildren: 0.12 }, // Каждая буква/слово с задержкой
        },
    };

    const letter = {
        hidden: { opacity: 0, y: 150 },
        visible: { opacity: 1, y: 0, transition: { ...transition, duration: 1.2 } },
    };

    return (
        <main>
            {/* КАСТОМНЫЙ КУРСОР */}
            <motion.div
                className="custom-cursor"
                style={{
                    position: 'fixed', top: 0, left: 0,
                    width: isHoveringLink ? '80px' : '20px',
                    height: isHoveringLink ? '80px' : '20px',
                    backgroundColor: 'white', borderRadius: '50%', pointerEvents: 'none', zIndex: 9999,
                    mixBlendMode: 'difference', // Инверсия цветов
                    display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'black', fontSize: '0.7rem', textTransform: 'uppercase', fontWeight: 'bold'
                }}
                animate={{ x: mousePosition.x - (isHoveringLink ? 40 : 10), y: mousePosition.y - (isHoveringLink ? 40 : 10) }}
                transition={{ type: "tween", ease: "backOut", duration: isHoveringLink ? 0.3 : 0.1 }}
            >
                {cursorText}
            </motion.div>

            {/* ГЛАВНЫЙ ЭКРАН (HERO) */}
            <section className="hero" style={{ height: '90vh' }}>
                {/* Эффект маски текста */}
                <motion.h1
                    className="hero-title"
                    initial="hidden" animate="visible" variants={sentence}
                >
                    {/* Каждая строка обернута в маску */}
                    <span className="overflow-hidden">
            <motion.span variants={letter} style={{ display: 'block' }}>Spatial</motion.span>
          </span>
                    <span className="overflow-hidden" style={{ marginLeft: '10vw' }}>
            <motion.span variants={letter} style={{ display: 'block', color: '#666' }}>Design</motion.span>
          </span>
                    <span className="overflow-hidden">
            <motion.span variants={letter} style={{ display: 'block' }}>Concepts.</motion.span>
          </span>
                </motion.h1>

                <motion.p
                    className="hero-subtitle"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ ...transition, delay: 1.4 }}
                >
                    Исследование форм, текстур и света. Создание пространств,
                    в которых эстетика минимализма встречается с функциональностью.
                </motion.p>
            </section>

            {/* АНИМИРОВАННАЯ ГАЛЕРЕЯ НА СКРОЛЛЕ */}
            <section className="project-grid">
                {projectsData.map((project, index) => (
                    <Link href={`/projects/${project.id}`} key={project.id}>
                        <motion.div
                            className="project-card"
                            // Появление при достижении вьюпорта
                            initial={{ opacity: 0, y: 150, scale: 0.95 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true, margin: "-25%" }} // Срабатывает, когда 25% элемента на экране
                            transition={{ duration: 1.4, ease: [0.19, 1, 0.22, 1], delay: index * 0.1 }}

                            // Интерактивность курсора при наведении на проект
                            onMouseEnter={() => { setCursorText("Смотреть"); setIsHoveringLink(true); }}
                            onMouseLeave={() => { setCursorText(""); setIsHoveringLink(false); }}
                        >
                            <div className="image-wrapper">
                                <img src={project.imageUrl} alt={project.title} className="project-image" />
                            </div>

                            <div className="project-info">
                                <h2 className="project-title">{project.title}</h2>
                                <span className="project-category">{project.category} • {project.year}</span>
                            </div>
                        </motion.div>
                    </Link>
                ))}
            </section>
        </main>
    );
}