import React, { useState, useRef, useEffect } from 'react';
import { format } from 'date-fns';
import { Calendar as CalendarIcon } from 'lucide-react';
import { cn } from '../../lib/utils';
import Calendar from './Calendar';

const DatePicker = ({ date, setDate, placeholder = "Pick a date", className }) => {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef(null);

    // Close on click outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (containerRef.current && !containerRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelect = (selectedDate) => {
        setDate(selectedDate);
        setIsOpen(false);
    };

    return (
        <div className={cn("relative group", isOpen ? "z-50" : "z-10", className)} ref={containerRef}>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className={cn(
                    "w-full flex items-center justify-start text-left font-normal",
                    "bg-primary/5 border border-primary/10 rounded-lg px-4 py-3 text-primary outline-none transition-all hover:bg-primary/10",
                    !date && "text-primary/30"
                )}
            >
                <CalendarIcon className="mr-2 h-4 w-4 opacity-50" />
                {date ? format(date, "PPP") : <span>{placeholder}</span>}
            </button>

            {isOpen && (
                <div className="absolute top-full lg:left-0 left-[-50px] mt-2 z-50">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={handleSelect}
                        initialFocus
                    />
                </div>
            )}
        </div>
    );
};

export default DatePicker;
