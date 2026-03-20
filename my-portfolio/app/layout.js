'use client'; // Делаем клиентским, так как используем анимации на макете

import './globals.css';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

// Настройка плавного плавного появления (tween)
const baseTransition = { duration: 1.4, ease: [0.19, 1, 0.22, 1] };

export default function RootLayout({ children }) {
    return (
        <html lang="ru">
        <body style={{ overflowX: 'hidden' }}> {/* Защита от горизонтального скролла */}
        <AnimatePresence mode="wait">
            <div className="container">
                {/* Анимированная шапка */}
                <motion.header
                    className="header"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ ...baseTransition, delay: 0.2 }}
                >
                    <Link href="/" className="logo">DESIGN.</Link>
                    <nav className="nav-links">
                        <Link href="/">Работы</Link>
                        <Link href="/about">Обо мне</Link>
                    </nav>
                </motion.header>

                {/* Анимированный контент страниц */}
                <motion.div
                    key="page-content"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ ...baseTransition, delay: 0.4 }}
                    style={{ minHeight: '80vh' }}
                >
                    {children}
                </motion.div>
            </div>
        </AnimatePresence>
        </body>
        </html>
    );
}