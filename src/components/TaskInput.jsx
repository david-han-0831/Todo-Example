import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';

const TaskInput = ({ onAdd }) => {
    const [text, setText] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim()) {
            onAdd(text);
            setText('');
        }
    };

    return (
        <motion.form
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            onSubmit={handleSubmit}
            style={{ position: 'relative', marginBottom: '2rem', width: '100%' }}
        >
            <div className="glass" style={{
                display: 'flex',
                alignItems: 'center',
                padding: '0.5rem',
                paddingLeft: '1.5rem',
                borderRadius: 'var(--radius-full)',
                overflow: 'hidden'
            }}>
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="할 일을 입력하세요..."
                    style={{
                        flex: 1,
                        background: 'transparent',
                        color: 'var(--text-primary)',
                        fontSize: '1.1rem',
                        padding: '0.5rem'
                    }}
                />
                <motion.button
                    className="animate-pulse-glow"
                    whileHover={{ scale: 1.1, backgroundColor: 'var(--secondary)' }}
                    whileTap={{ scale: 0.9 }}
                    type="submit"
                    style={{
                        background: 'var(--primary)',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '50%',
                        width: '40px',
                        height: '40px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 4px 12px rgba(157, 80, 187, 0.4)'
                    }}
                >
                    <Plus size={20} />
                </motion.button>
            </div>
        </motion.form>
    );
};

export default TaskInput;
