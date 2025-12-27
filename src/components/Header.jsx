import React from 'react';
import { motion } from 'framer-motion';

const Header = () => {
    const today = new Date().toLocaleDateString('ko-KR', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    return (
        <header style={{ marginBottom: '2rem', textAlign: 'center' }}>
            <motion.p
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '1rem', letterSpacing: '0.5px' }}
            >
                {today}
            </motion.p>
            <motion.h1
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, type: "spring" }}
                className="text-gradient"
                style={{ fontSize: '3rem', fontWeight: '800' }}
            >
                Focus Task
            </motion.h1>
        </header>
    );
};

export default Header;
