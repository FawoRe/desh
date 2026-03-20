'use client';

import { motion } from 'framer-motion';

const transition = { duration: 1.6, ease: [0.19, 1, 0.22, 1] };

export default function About() {
    return (
        <main style={{ padding: '0 0 100px' }}>
            {/* Раскрывающийся заголовок */}
            <div className="overflow-hidden" style={{ marginBottom: '80px' }}>
                <motion.h1
                    initial={{ opacity: 0, y: 150 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={transition}
                    style={{ fontSize: 'clamp(3rem, 7vw, 6rem)', fontWeight: 200, textTransform: 'uppercase', lineHeight: 1 }}
                >
                    Стремление <br/><span style={{ color: '#666' }}>к тишине.</span>
                </motion.h1>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '80px', alignItems: 'start' }}>

                {/* Анимированное фото */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ ...transition, delay: 0.3 }}
                    style={{ overflow: 'hidden' }} // Маска для фото
                >
                    <motion.img
                        src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1000"
                        alt="Interior Designer"
                        style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover', filter: 'grayscale(20%)' }}
                        initial={{ scale: 1.2 }}
                        animate={{ scale: 1 }}
                        transition={{ ...transition, delay: 0.3 }} // Фото плавно уменьшается внутри контейнера
                    />
                </motion.div>

                {/* Текстовый блок */}
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ ...transition, delay: 0.6 }}
                    style={{ fontSize: '1.3rem', lineHeight: '1.6', color: '#ccc', display: 'flex', flexDirection: 'column', gap: '30px' }}
                >
                    <p>
                        Я — студентка факультета дизайна интерьера. В своих работах я исследую симбиоз скандинавского минимализма, форм и абсолютной функциональности.
                    </p>
                    <p>
                        В данный момент я нахожусь и развиваюсь в Будапеште. Мой подход к проектированию строится на глубоком уважении к натуральным материалам, естественному свету и чистоте линий.
                    </p>

                    <div style={{ marginTop: '40px', paddingTop: '40px', borderTop: '1px solid #222' }}>
                        <h3 style={{ fontSize: '0.85rem', textTransform: 'uppercase', color: '#888', marginBottom: '20px', letterSpacing: '1px' }}>Инструментарий</h3>
                        <p style={{ fontSize: '1rem', color: '#fff' }}>3ds Max • Corona Render • Figma • AutoCAD • SketchUp</p>
                    </div>
                </motion.div>
            </div>
        </main>
    );
}