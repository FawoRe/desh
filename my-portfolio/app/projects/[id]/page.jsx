'use client';

import { motion } from 'framer-motion';
import { use } from 'react'; // Добавили импорт специального хука
import projectsData from '../../projects.json';
import Link from 'next/link';

export default function ProjectPage({ params }) {
    // Распаковываем параметры по новым правилам Next.js
    const unwrappedParams = use(params);

    // Ищем нужный проект по распакованному ID
    const project = projectsData.find(p => p.id === unwrappedParams.id);

    if (!project) return <div className="container" style={{ marginTop: '100px' }}>Проект не найден</div>;

    return (
        <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            style={{ paddingBottom: '100px' }}
        >
            <Link href="/" style={{ color: '#888', textDecoration: 'none', marginBottom: '40px', display: 'inline-block', position: 'relative', zIndex: 10 }}>
                ← Назад к проектам
            </Link>

            <h1 style={{ fontSize: 'clamp(3rem, 6vw, 6rem)', fontWeight: 300, margin: '0 0 20px 0', lineHeight: 1 }}>
                {project.title}
            </h1>

            <div style={{ display: 'flex', gap: '40px', color: '#888', marginBottom: '60px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                <span>Категория: {project.category}</span>
                <span>Год: {project.year}</span>
                <span>Софт: {project.tools.join(', ')}</span>
            </div>

            <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 1, ease: [0.19, 1, 0.22, 1] }}
                style={{ width: '100%', height: '80vh', overflow: 'hidden', borderRadius: '4px' }}
            >
                <img
                    src={project.imageUrl}
                    alt={project.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
            </motion.div>

            <div style={{ maxWidth: '800px', margin: '80px auto 0', fontSize: '1.5rem', lineHeight: '1.6', color: '#ccc', textAlign: 'center' }}>
                <p>{project.description}</p>
            </div>
        </motion.main>
    );
}