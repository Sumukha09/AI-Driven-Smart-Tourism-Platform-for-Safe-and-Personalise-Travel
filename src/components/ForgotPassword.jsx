import React, { useState } from 'react';
import Button from './UI/Button';
import { Link } from 'react-router-dom';
import { forgotPasswordSchema } from '../utils/validation';

const ForgotPassword = () => {
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [errors, setErrors] = useState({});

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validate form
        const result = forgotPasswordSchema.safeParse({ email });
        if (!result.success) {
            const fieldErrors = result.error.flatten().fieldErrors;
            setErrors({
                email: fieldErrors.email ? fieldErrors.email[0] : ''
            });
            return;
        }

        setLoading(true);

        // Mock Password Reset logic
        setTimeout(() => {
            setLoading(false);
            setSubmitted(true);
        }, 1500);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background px-4">
            <div className="w-full max-w-md bg-background border border-primary/10 rounded-xl shadow-2xl p-6 md:p-12 relative overflow-hidden">
                {/* Decorative Elements */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>

                <div className="text-center mb-8">
                    <h1 className="text-3xl font-black uppercase tracking-tighter text-primary mb-2">
                        Recover Password
                    </h1>
                    <p className="text-primary/60 font-medium">
                        Enter your email to receive a reset link
                    </p>
                </div>

                {!submitted ? (
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-xs uppercase font-bold tracking-widest text-primary/70 ml-1">
                                Email
                            </label>
                            <input
                                type="email"
                                name="email"
                                className={`w-full bg-primary/5 border rounded-lg px-4 py-3 text-primary outline-none focus:bg-primary/10 transition-all placeholder:text-primary/30 ${errors.email ? 'border-red-500 focus:border-red-500' : 'border-primary/10 focus:border-primary/40'}`}
                                placeholder="name@example.com"
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    if (errors.email) setErrors({ ...errors, email: '' });
                                }}
                            />
                            {errors.email && <p className="text-red-500 text-xs mt-1 ml-1">{errors.email}</p>}
                        </div>

                        <Button
                            variant="primary"
                            className="w-full mt-2"
                            type="submit"
                            disabled={loading}
                        >
                            {loading ? 'Sending Link...' : 'Send Reset Link'}
                        </Button>
                    </form>
                ) : (
                    <div className="text-center space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-primary">Check your email</h3>
                        <p className="text-primary/60">
                            We have sent a password reset link to <br />
                            <span className="font-bold text-primary">{email}</span>
                        </p>
                        <Button
                            variant="outline"
                            className="w-full mt-4"
                            onClick={() => {
                                setSubmitted(false);
                                setEmail('');
                                setErrors({});
                            }}
                        >
                            Try another email
                        </Button>
                    </div>
                )}

                <div className="mt-8 text-center">
                    <Link to="/login" className="text-sm font-bold text-primary hover:text-accent transition-colors flex items-center justify-center gap-2">
                        ← Back to Login
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;
