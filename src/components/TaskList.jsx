import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TaskItem from './TaskItem';

const TaskList = ({ todos, onToggle, onDelete }) => {
    if (todos.length === 0) {
        return (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{
                    textAlign: 'center',
                    color: 'var(--text-secondary)',
                    marginTop: '3rem',
                    fontStyle: 'italic'
                }}
            >
                할 일이 없습니다. 자유를 즐기세요!
            </motion.div>
        );
    }

    return (
        <ul style={{ listStyle: 'none', padding: 0, width: '100%' }}>
            <AnimatePresence mode="popLayout">
                {todos.map((todo) => (
                    <TaskItem
                        key={todo.id}
                        todo={todo}
                        onToggle={onToggle}
                        onDelete={onDelete}
                    />
                ))}
            </AnimatePresence>
        </ul>
    );
};

export default TaskList;
