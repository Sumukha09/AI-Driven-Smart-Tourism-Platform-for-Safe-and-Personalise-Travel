import React from 'react';

export const Label = ({ children, className = '' }) => (
    <label className={`block text-xs font-bold uppercase tracking-widest text-primary/70 mb-2 ml-1 ${className}`}>
        {children}
    </label>
);

export const Input = ({ className = '', ...props }) => (
    <input
        className={`w-full bg-primary/5 border border-primary/10 rounded-lg px-4 py-3 text-primary outline-none focus:border-primary/40 focus:bg-primary/10 transition-all placeholder:text-primary/30 ${className}`}
        {...props}
    />
);

export const Textarea = ({ className = '', ...props }) => (
    <textarea
        className={`w-full bg-primary/5 border border-primary/10 rounded-lg px-4 py-3 text-primary outline-none focus:border-primary/40 focus:bg-primary/10 transition-all placeholder:text-primary/30 min-h-[100px] resize-y ${className}`}
        {...props}
    />
);

export const Select = ({ options, placeholder, className = '', ...props }) => (
    <div className="relative">
        <select
            className={`w-full appearance-none bg-primary/5 border border-primary/10 rounded-lg px-4 py-3 text-primary outline-none focus:border-primary/40 focus:bg-primary/10 transition-all cursor-pointer ${className}`}
            {...props}
        >
            <option value="" disabled selected>{placeholder || "Select an option"}</option>
            {options.map((opt) => (
                <option key={opt.value} value={opt.value} className="bg-background text-primary">
                    {opt.label}
                </option>
            ))}
        </select>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-primary/50">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m6 9 6 6 6-6" />
            </svg>
        </div>
    </div>
);

export const RadioCard = ({ label, value, selected, onChange, icon: Icon }) => (
    <div
        onClick={() => onChange(value)}
        className={`cursor-pointer border rounded-xl p-4 flex flex-col items-center justify-center gap-3 transition-all duration-300 ${selected === value
            ? 'bg-accent border-accent text-background shadow-xl shadow-accent/20 scale-[1.02]'
            : 'bg-primary/5 border-primary/10 text-primary/60 hover:bg-primary/10 hover:border-primary/30'
            }`}
    >
        {Icon && <Icon size={24} />}
        <span className="text-sm font-bold uppercase tracking-wider text-center">{label}</span>
    </div>
);

export const CheckboxCard = ({ label, checked, onChange, icon: Icon }) => (
    <div
        onClick={() => onChange(!checked)}
        className={`cursor-pointer border rounded-xl p-4 flex flex-col items-center justify-center gap-3 transition-all duration-300 ${checked
            ? 'bg-accent/10 border-accent text-accent shadow-[0_0_15px_rgba(255,107,0,0.2)]'
            : 'bg-primary/5 border-primary/10 text-primary/60 hover:bg-primary/10 hover:border-primary/30'
            }`}
    >
        {Icon && <Icon size={24} />}
        <span className="text-sm font-bold uppercase tracking-wider text-center">{label}</span>
    </div>
);
