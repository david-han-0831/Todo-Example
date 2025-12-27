import React from 'react';
import { motion } from 'framer-motion';

const FilterBar = ({ currentFilter, setFilter, counts }) => {
    const filters = [
        { key: 'all', label: '전체' },
        { key: 'active', label: '진행중' },
        { key: 'completed', label: '완료' }
    ];

    return (
        <motion.div
            className="glass"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '0.5rem',
                padding: '0.5rem',
                borderRadius: 'var(--radius-full)',
                marginBottom: '2rem'
            }}
        >
            {filters.map(({ key, label }) => (
                <button
                    key={key}
                    onClick={() => setFilter(key)}
                    className="hover-shine"
                    style={{
                        padding: '0.5rem 1rem',
                        borderRadius: 'var(--radius-full)',
                        background: currentFilter === key ? 'var(--primary)' : 'transparent',
                        color: currentFilter === key ? '#fff' : 'var(--text-secondary)',
                        fontWeight: currentFilter === key ? '600' : '400',
                        fontSize: '1rem',
                        transition: 'all 0.3s ease',
                        position: 'relative'
                    }}
                >
                    {label}
                    {currentFilter === key && (
                        <motion.div
                            layoutId="activeFilter"
                            style={{
                                position: 'absolute',
                                inset: 0,
                                borderRadius: 'var(--radius-full)',
                                background: 'var(--primary)',
                                zIndex: -1
                            }}
                        />
                    )}
                    <span style={{ marginLeft: '6px', fontSize: '0.8em', opacity: 0.8 }}>
                        {counts[key] || 0}
                    </span>
                </button>
            ))}
        </motion.div>
    );
};

export default FilterBar;
