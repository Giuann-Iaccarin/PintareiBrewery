import React, { useEffect, useRef } from 'react';

const AnimateOnScroll = ({ children, animation = 'fade-up', threshold = 0.15, className = '' }) => {
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        if (!el || typeof IntersectionObserver === 'undefined') return;

        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('aos-animate');
                        // once animated, we can unobserve to avoid retrigger
                        io.unobserve(entry.target);
                    }
                });
            },
            { threshold }
        );

        // support animating immediate element and its direct children if have .aos-child
        if (el.classList.contains('aos-stagger')) {
            Array.from(el.children).forEach((child, i) => {
                child.style.setProperty('--delay', `${i * 80}ms`);
                child.classList.add('aos');
                child.classList.add(`aos-${animation}`);
                io.observe(child);
            });
        } else {
            el.classList.add('aos');
            el.classList.add(`aos-${animation}`);
            io.observe(el);
        }

        return () => io.disconnect();
    }, [animation, threshold]);

    return (
        <div ref={ref} className={className}>
            {children}
        </div>
    );
};

export default AnimateOnScroll;
