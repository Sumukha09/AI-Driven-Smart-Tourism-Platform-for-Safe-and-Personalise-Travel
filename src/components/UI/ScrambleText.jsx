import React, { useEffect, useState, useRef } from 'react';

const CHARS = "-_~`!@#$%^&*()+=[]{}|;:,.<>?";

const ScrambleText = ({ text, className = "", delay = 0, duration = 1000, trigger = true }) => {
    const [displayText, setDisplayText] = useState("");
    const [isFinished, setIsFinished] = useState(false);
    const timeoutRef = useRef(null);
    const intervalRef = useRef(null);

    useEffect(() => {
        if (!trigger) return;

        let startTime;
        let frameId;

        const animate = (time) => {
            if (!startTime) startTime = time;
            const progress = (time - startTime) / duration;

            if (progress < 1) {
                // Scramble logic
                let result = "";
                for (let i = 0; i < text.length; i++) {
                    // Reveal char if progress > char index ratio, else scramble
                    if (progress * text.length > i) {
                        result += text[i];
                    } else {
                        // result += CHARS[Math.floor(Math.random() * CHARS.length)];
                        // Optimization: Only scramble a subset or use spaces to preserve layout
                        if (text[i] === ' ') {
                            result += ' ';
                        } else {
                            result += CHARS[Math.floor(Math.random() * CHARS.length)];
                        }
                    }
                }
                setDisplayText(result);
                frameId = requestAnimationFrame(animate);
            } else {
                setDisplayText(text);
                setIsFinished(true);
            }
        };

        // Start animation after delay
        timeoutRef.current = setTimeout(() => {
            frameId = requestAnimationFrame(animate);
        }, delay);

        return () => {
            clearTimeout(timeoutRef.current);
            cancelAnimationFrame(frameId);
        };
    }, [text, delay, duration, trigger]);

    return (
        <span className={className}>
            {displayText || (
                // Initial placeholder to prevent layout shift (optional, or just show scrambled initially?)
                // Let's show spaces of correct length or random chars if desired.
                // For now, empty string is fine if we want it to 'appear'. 
                // But typically scramble starts with full length scrambled.
                // Let's initialize with scrambled text if we want immediate presence? 
                // For delayed start, maybe hidden?
                // Let's stick to empty -> scramble -> reveal for "typing" feel, 
                // OR full scrambled -> reveal for "decoding" feel.
                // User asked for "scrambled after some seconds reveal".
                // I'll assume they want it visible but scrambled first?
                // Actually, "animate it one by one" implies sequential appearance.
                // So empty start is good.
                ""
            )}
        </span>
    );
};

export default ScrambleText;
