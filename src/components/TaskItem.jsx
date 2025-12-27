import React from 'react';
import { motion } from 'framer-motion';
import { Trash2, Check } from 'lucide-react';

const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.2 }
    },
    exit: {
        opacity: 0,
        transition: { duration: 0.1 }
    }
};

const TaskItem = ({ todo, onToggle, onDelete }) => {
    return (
        <motion.li
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="glass-panel"
            style={{
                marginBottom: '0.8rem',
                padding: '1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden'
            }}
            onClick={() => onToggle(todo.id)}
        >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1 }}>
                <motion.div
                    initial={false}
                    animate={{
                        backgroundColor: todo.completed ? 'var(--accent-cyan)' : 'rgba(255,255,255,0.1)',
                        borderColor: todo.completed ? 'var(--accent-cyan)' : 'rgba(255,255,255,0.3)'
                    }}
                    transition={{ duration: 0.2 }}
                    style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        border: '2px solid',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                    }}
                >
                    {todo.completed && <Check size={14} color="#000" strokeWidth={3} />}
                </motion.div>

                <span style={{
                    textDecoration: todo.completed ? 'line-through' : 'none',
                    color: todo.completed ? 'var(--text-secondary)' : 'var(--text-primary)',
                    transition: 'all 0.3s',
                    fontSize: '1.15rem'
                }}>
                    {todo.text}
                </span>
            </div>

            <motion.button
                aria-label="할 일 삭제"
                whileHover={{ color: 'var(--accent-pink)', scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={(e) => {
                    e.stopPropagation();
                    onDelete(todo.id);
                }}
                style={{
                    color: 'var(--text-secondary)',
                    padding: '0.5rem',
                    display: 'flex',
                    alignItems: 'center'
                }}
            >
                <Trash2 size={18} />
            </motion.button>
        </motion.li>
    );
};

export default TaskItem;
